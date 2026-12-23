import React from 'react'

type Props = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: 'default' | 'secondary';
};

// A link styled as a button, so the whole shape is clickable.
export function ButtonLink({ variant = 'default', className = '', children, ...props }: Props) {
  const base = 'inline-flex items-center gap-2 px-4 py-2 rounded-2xl text-sm font-medium border transition';
  const styles = variant === 'secondary'
    ? 'bg-zinc-800 border-zinc-700 text-zinc-100 hover:bg-zinc-700'
    : 'bg-white text-zinc-900 border-transparent hover:bg-zinc-200';
  return <a className={`${base} ${styles} ${className}`} {...props}>{children}</a>;
}
