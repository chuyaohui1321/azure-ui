import { cn } from '../../lib/utils'
import { SkeletonProps } from '../../types'

const variantClasses = {
  text: 'rounded',
  rectangle: 'rounded-lg',
  circle: 'rounded-full'
}

export function Skeleton({
  variant = 'text',
  width = '100%',
  height,
  count = 1,
  animated = true,
  className,
  children,
  ...props
}: SkeletonProps) {
  const computedHeight = height || (variant === 'text' ? '1rem' : variant === 'circle' ? width : '4rem')
  const skeletons = Array.from({ length: count }, (_, i) => i)

  return (
    <div className={cn('space-y-2', className)} {...props}>
      {skeletons.map((i) => (
        <div
          key={i}
          className={cn(
            'bg-gradient-to-r from-azure-200 via-azure-100 to-azure-200',
            animated && 'animate-pulse',
            variantClasses[variant]
          )}
          style={{ width, height: computedHeight }}
        />
      ))}
      {children}
    </div>
  )
}

export function SkeletonText({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <Skeleton variant="text" className={className} {...props} />
}

export function SkeletonCircle({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <Skeleton variant="circle" className={className} {...props} />
}

export function SkeletonRectangle({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <Skeleton variant="rectangle" className={className} {...props} />
}
