import React from 'react'

type Props = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant: 'light' | 'outline-light';
};

// A link styled as a button, for use on the brand colour. The whole shape is clickable.
export function ButtonLink({ variant, className = '', children, ...props }: Props) {
  const base = 'inline-flex items-center gap-2 min-h-11 px-5 rounded-xl font-semibold border transition-colors';
  const styles = variant === 'light'
    ? 'bg-white text-brand border-white hover:bg-highlight hover:border-highlight dark:bg-accent dark:border-accent dark:hover:bg-white dark:hover:border-white'
    : 'border-white/50 text-white hover:bg-white/10';
  return <a className={`${base} ${styles} ${className}`} {...props}>{children}</a>;
}
