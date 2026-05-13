import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';

interface Props {
  to?: string;
  href?: string;
  children: ReactNode;
  variant?: 'primary' | 'outline' | 'ghost';
  className?: string;
}

export default function Button({ to, href, children, variant = 'primary', className = '' }: Props) {
  const base = 'inline-flex items-center gap-2 px-8 py-3 text-sm font-medium tracking-wider uppercase transition-all duration-300';

  const variants: Record<string, string> = {
    primary:
      'bg-gold-500 text-dark-950 hover:bg-gold-400',
    outline:
      'border border-gold-500/30 text-gold-500 hover:bg-gold-500/10 hover:border-gold-500',
    ghost:
      'text-gold-500 hover:bg-gold-500/10',
  };

  const cls = `${base} ${variants[variant]} ${className}`;

  if (to) {
    return <Link to={to} className={cls}>{children}</Link>;
  }
  if (href) {
    return <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{children}</a>;
  }
  return <button className={cls}>{children}</button>;
}
