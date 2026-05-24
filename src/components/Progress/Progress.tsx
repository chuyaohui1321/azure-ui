import { cn } from '../../lib/utils'
import { ProgressProps } from '../../types'

const variantClasses = {
  default: 'bg-azure-600',
  primary: 'bg-azure-600',
  success: 'bg-green-600',
  warning: 'bg-yellow-600',
  danger: 'bg-red-600'
}

const sizeClasses = {
  sm: 'h-1.5',
  md: 'h-2.5',
  lg: 'h-4'
}

export function Progress({
  value,
  max = 100,
  variant = 'default',
  size = 'md',
  showLabel = false,
  striped = false,
  animated = false,
  className,
  ...props
}: ProgressProps) {
  const percentage = Math.max(0, Math.min(100, (value / max) * 100))

  return (
    <div className={cn('w-full', className)} {...props}>
      <div className={cn('w-full bg-azure-100 rounded-full overflow-hidden', sizeClasses[size])}>
        <div
          className={cn(
            'h-full transition-all duration-500 ease-out',
            variantClasses[variant],
            striped && 'bg-stripes',
            animated && 'animate-pulse'
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
      {showLabel && (
        <div className="mt-1 text-sm text-gray-600 text-right">
          {Math.round(percentage)}%
        </div>
      )}
    </div>
  )
}
