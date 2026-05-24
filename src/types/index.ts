import { ReactNode } from 'react'

export interface BaseComponentProps {
  className?: string
  children?: ReactNode
}

export interface ButtonProps extends BaseComponentProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'success'
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  disabled?: boolean
  loading?: boolean
  type?: 'button' | 'submit' | 'reset'
  onClick?: () => void
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  fullWidth?: boolean
}

export interface CardProps extends BaseComponentProps {
  variant?: 'default' | 'elevated' | 'outlined'
  padding?: 'none' | 'sm' | 'md' | 'lg'
  onClick?: () => void
}

export interface BadgeProps extends BaseComponentProps {
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info'
  size?: 'sm' | 'md' | 'lg'
  dot?: boolean
}

export interface InputProps extends Omit<BaseComponentProps, 'children'> {
  variant?: 'default' | 'outlined' | 'filled'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  error?: boolean
  placeholder?: string
  value?: string
  onChange?: (value: string) => void
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  type?: 'text' | 'password' | 'email' | 'number'
  id?: string
  name?: string
}

export interface SwitchProps {
  checked?: boolean
  defaultChecked?: boolean
  onChange?: (checked: boolean) => void
  disabled?: boolean
  label?: string
  size?: 'sm' | 'md' | 'lg'
}

export interface CheckboxProps {
  checked?: boolean
  defaultChecked?: boolean
  onChange?: (checked: boolean) => void
  disabled?: boolean
  label?: string
  size?: 'sm' | 'md' | 'lg'
  indeterminate?: boolean
}

export interface RadioProps {
  checked?: boolean
  disabled?: boolean
  label?: string
  size?: 'sm' | 'md' | 'lg'
  value?: string
}

export interface RadioGroupProps extends BaseComponentProps {
  value?: string
  defaultValue?: string
  onChange?: (value: string) => void
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  direction?: 'horizontal' | 'vertical'
}

export interface SelectProps extends BaseComponentProps {
  options: Array<{ label: string; value: string }>
  value?: string
  defaultValue?: string
  onChange?: (value: string) => void
  disabled?: boolean
  placeholder?: string
  size?: 'sm' | 'md' | 'lg'
  variant?: 'default' | 'outlined' | 'filled'
}

export interface ModalProps extends BaseComponentProps {
  open: boolean
  onClose: () => void
  title?: ReactNode
  size?: 'sm' | 'md' | 'lg' | 'xl'
  closeOnOverlay?: boolean
  closeOnEsc?: boolean
  showCloseButton?: boolean
}

export interface TabsProps extends BaseComponentProps {
  activeTab: string
  onChange: (tab: string) => void
  variant?: 'default' | 'outline' | 'pills'
}

export interface TabProps extends BaseComponentProps {
  value: string
  disabled?: boolean
}

export interface ProgressProps {
  value: number
  max?: number
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  showLabel?: boolean
  striped?: boolean
  animated?: boolean
}

export interface TableProps extends BaseComponentProps {
  columns: Array<{
    key: string
    label: string
    sortable?: boolean
    render?: (value: any, record: any) => ReactNode
  }>
  data: any[]
  onRowClick?: (record: any) => void
  loading?: boolean
  pagination?: {
    currentPage: number
    totalPages: number
    onPageChange: (page: number) => void
  }
}

export interface SkeletonProps extends BaseComponentProps {
  variant?: 'text' | 'rectangle' | 'circle'
  width?: string | number
  height?: string | number
  count?: number
  animated?: boolean
}

export interface SpinnerProps extends BaseComponentProps {
  size?: 'sm' | 'md' | 'lg' | 'xl'
  color?: 'primary' | 'white'
}
