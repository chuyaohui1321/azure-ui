import { describe, it, expect, vi, fireEvent } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Pagination } from './Pagination';

describe('Pagination', () => {
  describe('Rendering', () => {
    it('should render with default props', () => {
      render(<Pagination total={50} pageSize={10} />);
      expect(screen.getByText('1')).toBeInTheDocument();
      expect(screen.getByText('5')).toBeInTheDocument();
    });

    it('should render with different variants', () => {
      const { rerender } = render(<Pagination total={50} variant="default" />);
      expect(screen.getByText('1')).toBeInTheDocument();

      rerender(<Pagination total={50} variant="primary" />);
      expect(screen.getByText('1')).toBeInTheDocument();
    });

    it('should render with different sizes', () => {
      const { rerender } = render(<Pagination total={50} size="sm" />);
      expect(screen.getByText('1')).toBeInTheDocument();

      rerender(<Pagination total={50} size="md" />);
      expect(screen.getByText('1')).toBeInTheDocument();

      rerender(<Pagination total={50} size="lg" />);
      expect(screen.getByText('1')).toBeInTheDocument();
    });

    it('should render with page size selector', () => {
      render(<Pagination total={50} showPageSizeSelector />);
      expect(screen.getByText('10')).toBeInTheDocument();
    });

    it('should render with total info', () => {
      render(<Pagination total={50} showTotal />);
      expect(screen.getByText('Total: 50')).toBeInTheDocument();
    });

    it('should render with custom total text', () => {
      render(
        <Pagination
          total={50}
          showTotal
          totalText={(total) => `共 ${total} 条`}
        />
      );
      expect(screen.getByText('共 50 条')).toBeInTheDocument();
    });

    it('should render with jump to page', () => {
      render(<Pagination total={50} showJump />);
      expect(screen.getByPlaceholderText('Go to')).toBeInTheDocument();
    });

    it('should render with disabled state', () => {
      render(<Pagination total={50} disabled />);
      expect(screen.getByText('1')).toBeInTheDocument();
    });

    it('should render with simple mode', () => {
      render(<Pagination total={50} simple />);
      expect(screen.getByText('1 / 5')).toBeInTheDocument();
    });

    it('should render with custom page size options', () => {
      render(
        <Pagination
          total={100}
          showPageSizeSelector
          pageSizeOptions={[5, 10, 20, 50]}
        />
      );
      expect(screen.getByText('5')).toBeInTheDocument();
      expect(screen.getByText('50')).toBeInTheDocument();
    });
  });

  describe('Value Handling', () => {
    it('should use default page', () => {
      render(<Pagination total={50} defaultPage={3} />);
      expect(screen.getByText('3')).toBeInTheDocument();
    });

    it('should use controlled page', () => {
      render(<Pagination total={50} page={2} onPageChange={() => {}} />);
      expect(screen.getByText('2')).toBeInTheDocument();
    });

    it('should use default page size', () => {
      render(<Pagination total={50} defaultPageSize={20} />);
      expect(screen.getByText('1')).toBeInTheDocument();
      expect(screen.getByText('3')).toBeInTheDocument();
    });

    it('should use controlled page size', () => {
      render(<Pagination total={50} pageSize={20} onPageSizeChange={() => {}} />);
      expect(screen.getByText('1')).toBeInTheDocument();
      expect(screen.getByText('3')).toBeInTheDocument();
    });
  });

  describe('Interaction', () => {
    it('should call onPageChange when page changes', () => {
      const onPageChange = vi.fn();
      render(<Pagination total={50} onPageChange={onPageChange} />);
      fireEvent.click(screen.getByText('2'));
      expect(onPageChange).toHaveBeenCalledWith(2);
    });

    it('should go to previous page', () => {
      const onPageChange = vi.fn();
      render(
        <Pagination
          total={50}
          defaultPage={2}
          onPageChange={onPageChange}
        />
      );
      fireEvent.click(screen.getByLabelText('Previous page'));
      expect(onPageChange).toHaveBeenCalledWith(1);
    });

    it('should go to next page', () => {
      const onPageChange = vi.fn();
      render(
        <Pagination
          total={50}
          defaultPage={1}
          onPageChange={onPageChange}
        />
      );
      fireEvent.click(screen.getByLabelText('Next page'));
      expect(onPageChange).toHaveBeenCalledWith(2);
    });

    it('should disable previous button on first page', () => {
      render(<Pagination total={50} defaultPage={1} />);
      expect(screen.getByLabelText('Previous page')).toBeDisabled();
    });

    it('should disable next button on last page', () => {
      render(<Pagination total={50} defaultPage={5} />);
      expect(screen.getByLabelText('Next page')).toBeDisabled();
    });
  });

  describe('Edge Cases', () => {
    it('should handle 0 total items', () => {
      render(<Pagination total={0} />);
      expect(screen.getByText('1')).toBeInTheDocument();
    });

    it('should handle page size larger than total', () => {
      render(<Pagination total={5} pageSize={10} />);
      expect(screen.getByText('1')).toBeInTheDocument();
    });

    it('should handle page number larger than total pages', () => {
      render(<Pagination total={50} defaultPage={10} />);
      expect(screen.getByText('5')).toBeInTheDocument();
    });

    it('should handle page number less than 1', () => {
      render(<Pagination total={50} defaultPage={0} />);
      expect(screen.getByText('1')).toBeInTheDocument();
    });
  });
});
