import React from 'react'

export function Badge({ className = '', children, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-lg text-sm border border-line bg-page ${className}`}
      {...props}
    >
      {children}
    </span>
  );
}
