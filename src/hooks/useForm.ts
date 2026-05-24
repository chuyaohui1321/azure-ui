import { useState, useCallback, useMemo } from 'react';

type FieldErrors<T> = Partial<Record<keyof T, string>>;
type FieldTouched<T> = Partial<Record<keyof T, boolean>>;
type ValidationRules<T> = Partial<Record<keyof T, ((value: T[keyof T], values: T) => string | undefined)[]>>;

type UseFormOptions<T> = {
  initialValues: T;
  validationRules?: ValidationRules<T>;
  onSubmit?: (values: T) => void | Promise<void>;
  validateOnChange?: boolean;
  validateOnBlur?: boolean;
};

export function useForm<T extends Record<string, unknown>>(options: UseFormOptions<T>) {
  const {
    initialValues,
    validationRules = {},
    onSubmit,
    validateOnChange = true,
    validateOnBlur = true,
  } = options;

  const [values, setValues] = useState<T>(initialValues);
  const [errors, setErrors] = useState<FieldErrors<T>>({});
  const [touched, setTouched] = useState<FieldTouched<T>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitCount, setSubmitCount] = useState(0);

  const validateField = useCallback(
    (name: keyof T, value: T[keyof T], allValues: T): string | undefined => {
      const rules = validationRules[name];
      if (!rules) return undefined;

      for (const rule of rules) {
        const error = rule(value, allValues);
        if (error) return error;
      }

      return undefined;
    },
    [validationRules],
  );

  const validateAll = useCallback(
    (currentValues: T = values): FieldErrors<T> => {
      const newErrors: FieldErrors<T> = {};

      for (const name in validationRules) {
        const error = validateField(name, currentValues[name], currentValues);
        if (error) {
          newErrors[name] = error;
        }
      }

      return newErrors;
    },
    [validationRules, validateField, values],
  );

  const isValid = useMemo(() => {
    return Object.keys(errors).length === 0;
  }, [errors]);

  const isDirty = useMemo(() => {
    return JSON.stringify(values) !== JSON.stringify(initialValues);
  }, [values, initialValues]);

  const setValue = useCallback(
    <K extends keyof T>(name: K, value: T[K]) => {
      setValues((prev) => ({ ...prev, [name]: value }));

      if (validateOnChange) {
        const error = validateField(name, value, { ...values, [name]: value });
        setErrors((prev) => ({
          ...prev,
          [name]: error,
        }));
      }
    },
    [validateField, validateOnChange, values],
  );

  const handleChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      const { name, value, type } = event.target;
      const fieldValue = type === 'checkbox' ? (event.target as HTMLInputElement).checked : value;
      setValue(name as keyof T, fieldValue as T[keyof T]);
    },
    [setValue],
  );

  const handleBlur = useCallback(
    (event: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      const { name } = event.target;
      setTouched((prev) => ({ ...prev, [name]: true }));

      if (validateOnBlur) {
        const error = validateField(name as keyof T, values[name as keyof T], values);
        setErrors((prev) => ({
          ...prev,
          [name]: error,
        }));
      }
    },
    [validateField, validateOnBlur, values],
  );

  const handleSubmit = useCallback(
    async (event?: React.FormEvent) => {
      if (event) {
        event.preventDefault();
      }

      setSubmitCount((prev) => prev + 1);

      const allTouched = Object.keys(values).reduce((acc, key) => {
        acc[key as keyof T] = true;
        return acc;
      }, {} as FieldTouched<T>);
      setTouched(allTouched);

      const validationErrors = validateAll();
      setErrors(validationErrors);

      if (Object.keys(validationErrors).length > 0) {
        return;
      }

      setIsSubmitting(true);

      try {
        await onSubmit?.(values);
      } catch (error) {
        console.error('Form submission error:', error);
      } finally {
        setIsSubmitting(false);
      }
    },
    [values, validateAll, onSubmit],
  );

  const reset = useCallback(
    (newValues?: T) => {
      const resetValues = newValues || initialValues;
      setValues(resetValues);
      setErrors({});
      setTouched({});
      setIsSubmitting(false);
    },
    [initialValues],
  );

  const setFieldTouched = useCallback(
    (name: keyof T, isTouched: boolean = true) => {
      setTouched((prev) => ({ ...prev, [name]: isTouched }));
    },
    [],
  );

  const setFieldError = useCallback(
    (name: keyof T, error: string | undefined) => {
      setErrors((prev) => ({
        ...prev,
        [name]: error,
      }));
    },
    [],
  );

  const getFieldProps = useCallback(
    <K extends keyof T>(name: K) => ({
      name,
      value: values[name],
      onChange: handleChange,
      onBlur: handleBlur,
      error: touched[name] ? errors[name] : undefined,
    }),
    [values, touched, errors, handleChange, handleBlur],
  );

  return {
    values,
    errors,
    touched,
    isSubmitting,
    submitCount,
    isValid,
    isDirty,
    setValue,
    setFieldTouched,
    setFieldError,
    handleChange,
    handleBlur,
    handleSubmit,
    reset,
    getFieldProps,
    validateAll,
    setValues,
  };
}

export const required = (message: string = 'This field is required') => (value: unknown) => {
  if (value === null || value === undefined || value === '') {
    return message;
  }
  return undefined;
};

export const minLength = (length: number, message?: string) => (value: string) => {
  if (value && value.length < length) {
    return message || `Minimum ${length} characters required`;
  }
  return undefined;
};

export const maxLength = (length: number, message?: string) => (value: string) => {
  if (value && value.length > length) {
    return message || `Maximum ${length} characters allowed`;
  }
  return undefined;
};

export const email = (message: string = 'Invalid email address') => (value: string) => {
  if (value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    return message;
  }
  return undefined;
};

export const pattern = (regex: RegExp, message: string = 'Invalid format') => (value: string) => {
  if (value && !regex.test(value)) {
    return message;
  }
  return undefined;
};

export const min = (minValue: number, message?: string) => (value: number | string) => {
  const num = typeof value === 'string' ? Number(value) : value;
  if (value !== '' && value !== null && value !== undefined && num < minValue) {
    return message || `Minimum value is ${minValue}`;
  }
  return undefined;
};

export const max = (maxValue: number, message?: string) => (value: number | string) => {
  const num = typeof value === 'string' ? Number(value) : value;
  if (value !== '' && value !== null && value !== undefined && num > maxValue) {
    return message || `Maximum value is ${maxValue}`;
  }
  return undefined;
};
