import React from 'react';
import { cn } from '../../lib/utils';

const Tag = React.forwardRef(({ className, variant = 'default', children, ...props }, ref) => {
  const variants = {
    default: 'bg-gray-100 text-text-primary',
    trending: 'bg-accent/10 text-accent border border-accent/20',
    niche: 'bg-primary/10 text-primary border border-primary/20',
  };
  
  return (
    <span
      ref={ref}
      className={cn(
        'inline-flex items-center rounded-sm px-2.5 py-0.5 text-xs font-medium transition-colors',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
});

Tag.displayName = 'Tag';

export { Tag };