'use client';

import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center whitespace-nowrap rounded-comic text-base font-bold ring-offset-white transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-comic-dark focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 font-comic tracking-wider border-3 border-comic-dark',
  {
    variants: {
      variant: {
        default:
          'bg-comic-primary text-comic-dark shadow-comic hover:shadow-comic-lg hover:-translate-y-1 hover:-translate-x-1 active:shadow-comic active:translate-y-0 active:translate-x-0',
        secondary:
          'bg-comic-accent text-white shadow-comic-blue hover:shadow-comic-lg hover:-translate-y-1 hover:-translate-x-1 active:shadow-comic-blue active:translate-y-0 active:translate-x-0',
        destructive:
          'bg-comic-secondary text-white shadow-comic-red hover:shadow-comic-lg hover:-translate-y-1 hover:-translate-x-1 active:shadow-comic-red active:translate-y-0 active:translate-x-0',
        outline:
          'bg-white text-comic-dark shadow-comic hover:bg-comic-bg hover:-translate-y-1 hover:-translate-x-1',
        ghost:
          'border-transparent shadow-none hover:bg-comic-primary/20 hover:shadow-comic',
        link: 'border-transparent shadow-none text-comic-accent underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-12 px-6 py-3',
        sm: 'h-9 rounded-comic px-4 text-sm',
        lg: 'h-14 rounded-comic-lg px-8 text-lg',
        xl: 'h-16 rounded-comic-lg px-10 text-xl',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
