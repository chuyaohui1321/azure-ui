import React from "react";
import { User } from "lucide-react";
import { cn } from "../../lib/utils";

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string;
  alt?: string;
  fallback?: string;
  size?: "sm" | "md" | "lg" | "xl";
  rounded?: boolean;
  bordered?: boolean;
}

const sizeStyles = {
  sm: "w-8 h-8 text-xs",
  md: "w-10 h-10 text-sm",
  lg: "w-12 h-12 text-base",
  xl: "w-16 h-16 text-xl",
};

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export function Avatar({
  src,
  alt,
  fallback,
  className,
  size = "md",
  rounded = false,
  bordered = false,
  ...props
}: AvatarProps) {
  const [error, setError] = React.useState(false);

  const handleError = () => {
    setError(true);
  };

  return (
    <div
      className={cn(
        "relative inline-flex items-center justify-center bg-azure-200 text-azure-800 font-medium overflow-hidden",
        sizeStyles[size],
        rounded ? "rounded-full" : "rounded-md",
        bordered ? "ring-2 ring-azure-500" : "",
        className
      )}
      {...props}
    >
      {src && !error ? (
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover"
          onError={handleError}
        />
      ) : fallback ? (
        <span>{getInitials(fallback)}</span>
      ) : (
        <User className="w-1/2 h-1/2" />
      )}
    </div>
  );
}
