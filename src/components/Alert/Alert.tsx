import React from "react";
import { X, CheckCircle, AlertCircle, AlertTriangle, Info } from "lucide-react";
import { cn } from "../../lib/utils";

export interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: "info" | "success" | "warning" | "error";
  title?: string;
  onClose?: () => void;
  closable?: boolean;
}

const variantStyles = {
  info: "border-azure-300 bg-azure-50 text-azure-800",
  success: "border-azure-300 bg-azure-50 text-azure-800",
  warning: "border-azure-300 bg-azure-50 text-azure-800",
  error: "border-azure-300 bg-azure-50 text-azure-800",
};

const iconMap = {
  info: <Info className="w-5 h-5 text-azure-600" />,
  success: <CheckCircle className="w-5 h-5 text-azure-600" />,
  warning: <AlertTriangle className="w-5 h-5 text-azure-600" />,
  error: <AlertCircle className="w-5 h-5 text-azure-600" />,
};

export function Alert({
  children,
  className,
  variant = "info",
  title,
  onClose,
  closable = false,
  ...props
}: AlertProps) {
  return (
    <div
      className={cn(
        "flex items-start gap-3 p-4 border rounded-lg",
        variantStyles[variant],
        className
      )}
      role="alert"
      {...props}
    >
      <div className="flex-shrink-0 mt-0.5">{iconMap[variant]}</div>
      
      <div className="flex-1">
        {title && <h4 className="font-semibold mb-1">{title}</h4>}
        <div className="text-sm">{children}</div>
      </div>
      
      {closable && onClose && (
        <button
          onClick={onClose}
          className="flex-shrink-0 opacity-70 hover:opacity-100 transition-opacity"
          aria-label="Close alert"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
