import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Table, TableHeader, TableBody, TableRow, TableCell } from './Table';

describe('Table', () => {
  const mockData = [
    { id: 1, name: 'John Doe', age: 30, email: 'john@example.com' },
    { id: 2, name: 'Jane Smith', age: 25, email: 'jane@example.com' },
    { id: 3, name: 'Bob Johnson', age: 35, email: 'bob@example.com' },
  ];

  const columns = [
    { key: 'id', header: 'ID' },
    { key: 'name', header: 'Name' },
    { key: 'age', header: 'Age' },
    { key: 'email', header: 'Email' },
  ];

  describe('Rendering', () => {
    it('should render with default props', () => {
      render(<Table data={mockData} columns={columns} />);
      expect(screen.getByText('John Doe')).toBeInTheDocument();
      expect(screen.getByText('Jane Smith')).toBeInTheDocument();
    });

    it('should render with different variants', () => {
      const { rerender } = render(
        <Table data={mockData} columns={columns} variant="default" />
      );
      expect(screen.getByText('John Doe')).toBeInTheDocument();

      rerender(<Table data={mockData} columns={columns} variant="primary" />);
      expect(screen.getByText('John Doe')).toBeInTheDocument();
    });

    it('should render with different sizes', () => {
      const { rerender } = render(
        <Table data={mockData} columns={columns} size="sm" />
      );
      expect(screen.getByText('John Doe')).toBeInTheDocument();

      rerender(<Table data={mockData} columns={columns} size="md" />);
      expect(screen.getByText('John Doe')).toBeInTheDocument();

      rerender(<Table data={mockData} columns={columns} size="lg" />);
      expect(screen.getByText('John Doe')).toBeInTheDocument();
    });

    it('should render with header', () => {
      render(<Table data={mockData} columns={columns} />);
      expect(screen.getByText('ID')).toBeInTheDocument();
      expect(screen.getByText('Name')).toBeInTheDocument();
      expect(screen.getByText('Age')).toBeInTheDocument();
      expect(screen.getByText('Email')).toBeInTheDocument();
    });

    it('should render with empty state', () => {
      render(<Table data={[]} columns={columns} />);
      expect(screen.getByText('No data available')).toBeInTheDocument();
    });

    it('should render with custom empty state', () => {
      render(
        <Table
          data={[]}
          columns={columns}
          emptyText="Nothing to show"
        />
      );
      expect(screen.getByText('Nothing to show')).toBeInTheDocument();
    });

    it('should render with loading state', () => {
      render(<Table data={mockData} columns={columns} loading />);
      expect(screen.getByText('Loading...')).toBeInTheDocument();
    });

    it('should render with bordered style', () => {
      render(<Table data={mockData} columns={columns} bordered />);
      expect(screen.getByText('John Doe')).toBeInTheDocument();
    });

    it('should render with striped style', () => {
      render(<Table data={mockData} columns={columns} striped />);
      expect(screen.getByText('John Doe')).toBeInTheDocument();
    });

    it('should render with hover style', () => {
      render(<Table data={mockData} columns={columns} hoverable />);
      expect(screen.getByText('John Doe')).toBeInTheDocument();
    });

    it('should render with pagination', () => {
      render(
        <Table
          data={mockData}
          columns={columns}
          pagination={{ total: 3 }}
        />
      );
      expect(screen.getByText('1')).toBeInTheDocument();
    });

    it('should render with selection', () => {
      render(<Table data={mockData} columns={columns} selectable />);
      expect(screen.getAllByRole('checkbox')).toHaveLength(4);
    });
  });

  describe('Column Configuration', () => {
    it('should render with custom cell render', () => {
      const customColumns = [
        ...columns,
        {
          key: 'actions',
          header: 'Actions',
          render: (_: any, row: any) => <button>Edit {row.name}</button>,
        },
      ];
      render(<Table data={mockData} columns={customColumns} />);
      expect(screen.getByText('Edit John Doe')).toBeInTheDocument();
    });

    it('should render with column width', () => {
      const customColumns = columns.map((col) => ({ ...col, width: 100 }));
      render(<Table data={mockData} columns={customColumns} />);
      expect(screen.getByText('John Doe')).toBeInTheDocument();
    });

    it('should render with sortable columns', () => {
      const customColumns = columns.map((col) => ({ ...col, sortable: true }));
      render(<Table data={mockData} columns={customColumns} />);
      expect(screen.getByText('ID')).toBeInTheDocument();
    });
  });
});
