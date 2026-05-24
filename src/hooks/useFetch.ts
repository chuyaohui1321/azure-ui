import { useState, useEffect, useCallback, useRef, useReducer } from 'react';

type FetchState<T> = {
  data: T | null;
  error: Error | null;
  isLoading: boolean;
  isSuccess: boolean;
  isError: boolean;
};

type FetchAction<T> =
  | { type: 'FETCH_INIT' }
  | { type: 'FETCH_SUCCESS'; payload: T }
  | { type: 'FETCH_FAILURE'; payload: Error };

function fetchReducer<T>(state: FetchState<T>, action: FetchAction<T>): FetchState<T> {
  switch (action.type) {
    case 'FETCH_INIT':
      return {
        ...state,
        isLoading: true,
        isSuccess: false,
        isError: false,
        error: null,
      };
    case 'FETCH_SUCCESS':
      return {
        ...state,
        isLoading: false,
        isSuccess: true,
        isError: false,
        data: action.payload,
        error: null,
      };
    case 'FETCH_FAILURE':
      return {
        ...state,
        isLoading: false,
        isSuccess: false,
        isError: true,
        error: action.payload,
      };
    default:
      throw new Error('Unexpected action type');
  }
}

type UseFetchOptions = {
  enabled?: boolean;
  refetchInterval?: number;
  onSuccess?: <T>(data: T) => void;
  onError?: (error: Error) => void;
  retries?: number;
  retryDelay?: number;
  cacheTime?: number;
  staleTime?: number;
};

const initialState = {
  data: null,
  error: null,
  isLoading: false,
  isSuccess: false,
  isError: false,
};

const cache = new Map<string, { data: unknown; timestamp: number }>();

export function useFetch<T = unknown>(
  url: string,
  options?: RequestInit,
  fetchOptions?: UseFetchOptions,
) {
  const {
    enabled = true,
    refetchInterval,
    onSuccess,
    onError,
    retries = 0,
    retryDelay = 1000,
    cacheTime = 5 * 60 * 1000,
    staleTime = 0,
  } = fetchOptions || {};

  const [state, dispatch] = useReducer(fetchReducer<T>, initialState);
  const retryCountRef = useRef(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const fetchData = useCallback(async () => {
    if (!enabled) return;

    const cacheKey = `${url}-${JSON.stringify(options)}`;
    const cached = cache.get(cacheKey);

    if (cached && Date.now() - cached.timestamp < staleTime) {
      dispatch({ type: 'FETCH_SUCCESS', payload: cached.data as T });
      return;
    }

    dispatch({ type: 'FETCH_INIT' });

    try {
      const response = await fetch(url, options);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      cache.set(cacheKey, { data, timestamp: Date.now() });

      dispatch({ type: 'FETCH_SUCCESS', payload: data });
      retryCountRef.current = 0;
      onSuccess?.(data);
    } catch (error) {
      if (retryCountRef.current < retries) {
        retryCountRef.current++;
        setTimeout(fetchData, retryDelay);
        return;
      }

      dispatch({ type: 'FETCH_FAILURE', payload: error as Error });
      onError?.(error as Error);
    }
  }, [url, options, enabled, retries, retryDelay, staleTime, onSuccess, onError]);

  const refetch = useCallback(() => {
    retryCountRef.current = 0;
    fetchData();
  }, [fetchData]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  useEffect(() => {
    if (refetchInterval && enabled) {
      intervalRef.current = setInterval(fetchData, refetchInterval);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [refetchInterval, enabled, fetchData]);

  useEffect(() => {
    const cleanup = () => {
      const now = Date.now();
      for (const [key, value] of cache.entries()) {
        if (now - value.timestamp > cacheTime) {
          cache.delete(key);
        }
      }
    };

    const interval = setInterval(cleanup, cacheTime);
    return () => clearInterval(interval);
  }, [cacheTime]);

  return {
    ...state,
    refetch,
  };
}

export function useLazyFetch<T = unknown>(
  options?: RequestInit,
  fetchOptions?: UseFetchOptions,
) {
  const [url, setUrl] = useState<string | null>(null);
  const result = useFetch<T>(url || '', options, { ...fetchOptions, enabled: !!url });

  const fetch = useCallback((newUrl: string) => {
    setUrl(newUrl);
  }, []);

  return { ...result, fetch };
}
