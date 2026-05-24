import { forwardRef } from 'react'
import { cn } from '../../lib/utils'
import { TableProps } from '../../types'

export const Table = forwardRef<HTMLTableElement, TableProps>(
  (
    {
      className,
      columns,
      data,
      onRowClick,
      loading = false,
      pagination,
      children,
      ...props
    },
    ref
  ) => {
    const handlePageChange = (page: number) => {
      if (pagination?.onPageChange) {
        pagination.onPageChange(page)
      }
    }

    const renderPagination = () => {
      if (!pagination) return null

      const { currentPage, totalPages } = pagination
      const pages = Array.from({ length: totalPages }, (_, i) => i + 1)

      return (
        <div className="flex items-center justify-center gap-2 mt-4">
          <button
            onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className="px-3 py-1 rounded border border-azure-200 hover:bg-azure-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            上一页
          </button>
          {pages.map((page) => (
            <button
              key={page}
              onClick={() => handlePageChange(page)}
              className={cn(
                'px-3 py-1 rounded border transition-all',
                currentPage === page
                  ? 'bg-azure-600 text-white border-azure-600'
                  : 'border-azure-200 hover:bg-azure-50'
              )}
            >
              {page}
            </button>
          ))}
          <button
            onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
            className="px-3 py-1 rounded border border-azure-200 hover:bg-azure-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            下一页
          </button>
        </div>
      )
    }

    if (loading) {
      return (
        <div className="flex items-center justify-center py-8">
          <div className="w-6 h-6 border-2 border-azure-600 border-t-transparent rounded-full animate-spin" />
        </div>
      )
    }

    return (
      <div className={cn('w-full overflow-x-auto', className)}>
        <table
          ref={ref}
          className="w-full border-collapse"
          {...props}
        >
          <thead className="bg-azure-50">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  className="px-4 py-3 text-left text-sm font-semibold text-azure-900 border-b border-azure-200"
                >
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, index) => (
              <tr
                key={index}
                onClick={() => onRowClick?.(row)}
                className={cn(
                  'hover:bg-azure-50 transition-colors',
                  onRowClick && 'cursor-pointer'
                )}
              >
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className="px-4 py-3 text-sm text-gray-700 border-b border-azure-100"
                  >
                    {column.render ? column.render(row[column.key], row) : row[column.key]}
                  </td>
                ))}
              </tr>
            ))}
            {data.length === 0 && (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-4 py-8 text-center text-gray-500"
                >
                  暂无数据
                </td>
              </tr>
            )}
          </tbody>
        </table>
        {renderPagination()}
      </div>
    )
  }
)

Table.displayName = 'Table'

export function TableHeader({ children, className }: { children: React.ReactNode; className?: string }) {
  return <thead className={cn('bg-azure-50', className)}>{children}</thead>
}

export function TableBody({ children, className }: { children: React.ReactNode; className?: string }) {
  return <tbody className={cn('', className)}>{children}</tbody>
}

export function TableRow({ children, className }: { children: React.ReactNode; className?: string }) {
  return <tr className={cn('hover:bg-azure-50 transition-colors', className)}>{children}</tr>
}

export function TableHead({ children, className }: { children: React.ReactNode; className?: string }) {
  return <th className={cn('px-4 py-3 text-left text-sm font-semibold text-azure-900 border-b border-azure-200', className)}>{children}</th>
}

export function TableCell({ children, className }: { children: React.ReactNode; className?: string }) {
  return <td className={cn('px-4 py-3 text-sm text-gray-700 border-b border-azure-100', className)}>{children}</td>
}

export function TableCaption({ children, className }: { children: React.ReactNode; className?: string }) {
  return <caption className={cn('mt-2 text-sm text-gray-500', className)}>{children}</caption>
}

export function TableFooter({ children, className }: { children: React.ReactNode; className?: string }) {
  return <tfoot className={cn('bg-azure-50', className)}>{children}</tfoot>
}
