import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Modal } from './Modal';

describe('Modal', () => {
  describe('Rendering', () => {
    it('should render modal when open', () => {
      render(
        <Modal open={true} onClose={() => {}}>
          <div>Modal Content</div>
        </Modal>
      );
      expect(screen.getByText('Modal Content')).toBeInTheDocument();
    });

    it('should not render modal when closed', () => {
      render(
        <Modal open={false} onClose={() => {}}>
          <div>Modal Content</div>
        </Modal>
      );
      expect(screen.queryByText('Modal Content')).not.toBeInTheDocument();
    });

    it('should render title when provided', () => {
      render(
        <Modal open={true} onClose={() => {}} title="Modal Title">
          <div>Modal Content</div>
        </Modal>
      );
      expect(screen.getByText('Modal Title')).toBeInTheDocument();
    });

    it('should render description when provided', () => {
      render(
        <Modal open={true} onClose={() => {}} description="Modal Description">
          <div>Modal Content</div>
        </Modal>
      );
      expect(screen.getByText('Modal Description')).toBeInTheDocument();
    });

    it('should render footer when children with type footer are provided', () => {
      render(
        <Modal open={true} onClose={() => {}}>
          <div>Modal Content</div>
          <Modal.Footer>
            <button>Close</button>
          </Modal.Footer>
        </Modal>
      );
      expect(screen.getByText('Close')).toBeInTheDocument();
    });
  });

  describe('Interactions', () => {
    it('should call onClose when clicking close button', () => {
      const onClose = vi.fn();
      render(
        <Modal open={true} onClose={onClose}>
          <div>Modal Content</div>
        </Modal>
      );
      const closeButton = screen.getByRole('button', { name: /close/i });
      fireEvent.click(closeButton);
      expect(onClose).toHaveBeenCalled();
    });

    it('should call onClose when clicking overlay', () => {
      const onClose = vi.fn();
      render(
        <Modal open={true} onClose={onClose}>
          <div>Modal Content</div>
        </Modal>
      );
      const overlay = screen.getByTestId('modal-overlay');
      fireEvent.click(overlay);
      expect(onClose).toHaveBeenCalled();
    });

    it('should call onClose when pressing escape key', () => {
      const onClose = vi.fn();
      render(
        <Modal open={true} onClose={onClose}>
          <div>Modal Content</div>
        </Modal>
      );
      fireEvent.keyDown(document, { key: 'Escape' });
      expect(onClose).toHaveBeenCalled();
    });
  });

  describe('States', () => {
    it('should be loading when loading prop is true', () => {
      render(
        <Modal open={true} onClose={() => {}} loading>
          <div>Modal Content</div>
        </Modal>
      );
      expect(screen.getByTestId('loading-spinner')).toBeInTheDocument();
    });

    it('should not show close button when hideCloseButton is true', () => {
      render(
        <Modal open={true} onClose={() => {}} hideCloseButton>
          <div>Modal Content</div>
        </Modal>
      );
      expect(screen.queryByRole('button', { name: /close/i })).not.toBeInTheDocument();
    });

    it('should not close on overlay click when preventCloseOnOverlayClick is true', () => {
      const onClose = vi.fn();
      render(
        <Modal open={true} onClose={onClose} preventCloseOnOverlayClick>
          <div>Modal Content</div>
        </Modal>
      );
      const overlay = screen.getByTestId('modal-overlay');
      fireEvent.click(overlay);
      expect(onClose).not.toHaveBeenCalled();
    });

    it('should not close on escape key when preventCloseOnEscape is true', () => {
      const onClose = vi.fn();
      render(
        <Modal open={true} onClose={onClose} preventCloseOnEscape>
          <div>Modal Content</div>
        </Modal>
      );
      fireEvent.keyDown(document, { key: 'Escape' });
      expect(onClose).not.toHaveBeenCalled();
    });
  });

  describe('Sizes', () => {
    it('should apply sm size class', () => {
      render(
        <Modal open={true} onClose={() => {}} size="sm">
          <div>Modal Content</div>
        </Modal>
      );
      const modal = screen.getByTestId('modal-content');
      expect(modal).toHaveClass('max-w-sm');
    });

    it('should apply md size class', () => {
      render(
        <Modal open={true} onClose={() => {}} size="md">
          <div>Modal Content</div>
        </Modal>
      );
      const modal = screen.getByTestId('modal-content');
      expect(modal).toHaveClass('max-w-md');
    });

    it('should apply lg size class', () => {
      render(
        <Modal open={true} onClose={() => {}} size="lg">
          <div>Modal Content</div>
        </Modal>
      );
      const modal = screen.getByTestId('modal-content');
      expect(modal).toHaveClass('max-w-lg');
    });

    it('should apply xl size class', () => {
      render(
        <Modal open={true} onClose={() => {}} size="xl">
          <div>Modal Content</div>
        </Modal>
      );
      const modal = screen.getByTestId('modal-content');
      expect(modal).toHaveClass('max-w-xl');
    });
  });

  describe('Customization', () => {
    it('should accept custom className', () => {
      render(
        <Modal open={true} onClose={() => {}} className="custom-modal">
          <div>Modal Content</div>
        </Modal>
      );
      const modal = screen.getByTestId('modal-content');
      expect(modal).toHaveClass('custom-modal');
    });

    it('should accept custom overlay className', () => {
      render(
        <Modal open={true} onClose={() => {}} overlayClassName="custom-overlay">
          <div>Modal Content</div>
        </Modal>
      );
      const overlay = screen.getByTestId('modal-overlay');
      expect(overlay).toHaveClass('custom-overlay');
    });
  });
});
