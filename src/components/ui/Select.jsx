import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '../../lib/utils';

const Select = ({ value, onValueChange, children, ...props }) => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="relative" {...props}>
      {React.Children.map(children, child => {
        if (child.type === SelectTrigger) {
          return React.cloneElement(child, { isOpen, setIsOpen, value });
        }
        if (child.type === SelectContent) {
          return React.cloneElement(child, { isOpen, setIsOpen, onValueChange, value });
        }
        return child;
      })}
    </div>
  );
};

const SelectTrigger = ({ className, children, isOpen, setIsOpen, value, ...props }) => (
  <button
    type="button"
    className={cn(
      'flex h-10 w-full items-center justify-between rounded-md border border-gray-200 bg-surface px-3 py-2 text-sm placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-primary disabled:cursor-not-allowed disabled:opacity-50',
      className
    )}
    onClick={() => setIsOpen(!isOpen)}
    {...props}
  >
    {children}
    <ChevronDown className={cn("h-4 w-4 opacity-50 transition-transform", isOpen && "rotate-180")} />
  </button>
);

const SelectContent = ({ className, children, isOpen, setIsOpen, onValueChange, value, ...props }) => {
  if (!isOpen) return null;
  
  return (
    <div
      className={cn(
        'absolute z-50 mt-1 w-full overflow-hidden rounded-md border border-gray-200 bg-surface shadow-lg animate-fade-in',
        className
      )}
      {...props}
    >
      <div className="p-1 max-h-60 overflow-auto">
        {React.Children.map(children, child => {
          if (child.type === SelectItem) {
            return React.cloneElement(child, { onValueChange, setIsOpen, isSelected: value === child.props.value });
          }
          return child;
        })}
      </div>
    </div>
  );
};

const SelectItem = ({ className, children, value, onValueChange, setIsOpen, isSelected, ...props }) => (
  <button
    type="button"
    className={cn(
      'relative flex w-full cursor-pointer select-none items-center rounded-sm py-1.5 pl-2 pr-2 text-sm outline-none hover:bg-gray-100 focus:bg-gray-100',
      isSelected && 'bg-primary/10 text-primary',
      className
    )}
    onClick={() => {
      onValueChange?.(value);
      setIsOpen(false);
    }}
    {...props}
  >
    {children}
  </button>
);

const SelectValue = ({ placeholder, children }) => (
  <span className="block truncate">
    {children || placeholder}
  </span>
);

export { Select, SelectContent, SelectItem, SelectTrigger, SelectValue };