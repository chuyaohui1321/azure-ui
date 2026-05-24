import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Skeleton, SkeletonText, SkeletonAvatar, SkeletonButton, SkeletonImage } from './Skeleton';

describe('Skeleton', () => {
  describe('Skeleton', () => {
    it('should render with default props', () => {
      render(<Skeleton />);
      expect(screen.getByRole('status')).toBeInTheDocument();
    });

    it('should render with text variant', () => {
      render(<Skeleton variant="text" />);
      expect(screen.getByRole('status')).toBeInTheDocument();
    });

    it('should render with circular variant', () => {
      render(<Skeleton variant="circular" />);
      expect(screen.getByRole('status')).toBeInTheDocument();
    });

    it('should render with rectangular variant', () => {
      render(<Skeleton variant="rectangular" />);
      expect(screen.getByRole('status')).toBeInTheDocument();
    });

    it('should render with custom width and height', () => {
      render(<Skeleton width={200} height={200} />);
      expect(screen.getByRole('status')).toBeInTheDocument();
    });

    it('should render with animation disabled', () => {
      render(<Skeleton animation={false} />);
      expect(screen.getByRole('status')).toBeInTheDocument();
    });

    it('should render with wave animation', () => {
      render(<Skeleton animation="wave" />);
      expect(screen.getByRole('status')).toBeInTheDocument();
    });

    it('should render with custom className', () => {
      render(<Skeleton className="custom-skeleton" />);
      expect(screen.getByRole('status')).toHaveClass('custom-skeleton');
    });
  });

  describe('SkeletonText', () => {
    it('should render single line by default', () => {
      render(<SkeletonText />);
      const skeletons = screen.getAllByRole('status');
      expect(skeletons.length).toBeGreaterThan(0);
    });

    it('should render multiple lines', () => {
      render(<SkeletonText lines={5} />);
      const skeletons = screen.getAllByRole('status');
      expect(skeletons.length).toBeGreaterThan(0);
    });

    it('should render with custom line widths', () => {
      render(
        <SkeletonText
          lines={3}
          lineWidths={['100%', '80%', '60%']}
        />
      );
      const skeletons = screen.getAllByRole('status');
      expect(skeletons.length).toBeGreaterThan(0);
    });
  });

  describe('SkeletonAvatar', () => {
    it('should render with default props', () => {
      render(<SkeletonAvatar />);
      expect(screen.getByRole('status')).toBeInTheDocument();
    });

    it('should render with different sizes', () => {
      const { rerender } = render(<SkeletonAvatar size="sm" />);
      expect(screen.getByRole('status')).toBeInTheDocument();

      rerender(<SkeletonAvatar size="md" />);
      expect(screen.getByRole('status')).toBeInTheDocument();

      rerender(<SkeletonAvatar size="lg" />);
      expect(screen.getByRole('status')).toBeInTheDocument();

      rerender(<SkeletonAvatar size="xl" />);
      expect(screen.getByRole('status')).toBeInTheDocument();
    });

    it('should render with custom size', () => {
      render(<SkeletonAvatar size={48} />);
      expect(screen.getByRole('status')).toBeInTheDocument();
    });

    it('should render with square shape', () => {
      render(<SkeletonAvatar shape="square" />);
      expect(screen.getByRole('status')).toBeInTheDocument();
    });
  });

  describe('SkeletonButton', () => {
    it('should render with default props', () => {
      render(<SkeletonButton />);
      expect(screen.getByRole('status')).toBeInTheDocument();
    });

    it('should render with different sizes', () => {
      const { rerender } = render(<SkeletonButton size="sm" />);
      expect(screen.getByRole('status')).toBeInTheDocument();

      rerender(<SkeletonButton size="md" />);
      expect(screen.getByRole('status')).toBeInTheDocument();

      rerender(<SkeletonButton size="lg" />);
      expect(screen.getByRole('status')).toBeInTheDocument();
    });

    it('should render with different variants', () => {
      const { rerender } = render(<SkeletonButton variant="default" />);
      expect(screen.getByRole('status')).toBeInTheDocument();

      rerender(<SkeletonButton variant="outline" />);
      expect(screen.getByRole('status')).toBeInTheDocument();
    });

    it('should render with full width', () => {
      render(<SkeletonButton fullWidth />);
      expect(screen.getByRole('status')).toBeInTheDocument();
    });
  });

  describe('SkeletonImage', () => {
    it('should render with default props', () => {
      render(<SkeletonImage />);
      expect(screen.getByRole('status')).toBeInTheDocument();
    });

    it('should render with custom dimensions', () => {
      render(<SkeletonImage width={300} height={200} />);
      expect(screen.getByRole('status')).toBeInTheDocument();
    });

    it('should render with aspect ratio', () => {
      render(<SkeletonImage aspectRatio="16:9" />);
      expect(screen.getByRole('status')).toBeInTheDocument();
    });

    it('should render with aspect ratio 4:3', () => {
      render(<SkeletonImage aspectRatio="4:3" />);
      expect(screen.getByRole('status')).toBeInTheDocument();
    });

    it('should render with aspect ratio 1:1', () => {
      render(<SkeletonImage aspectRatio="1:1" />);
      expect(screen.getByRole('status')).toBeInTheDocument();
    });
  });
});
