import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

const base =
  'box-border inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold no-underline transition-colors disabled:cursor-default disabled:opacity-50 [&_svg]:size-[18px] [&_svg]:shrink-0';

const variants = {
  primary: 'border-0 bg-accent text-ink hover:bg-accent-hover hover:text-ink',
  secondary: 'border border-line-strong bg-paper text-ink hover:bg-surface hover:text-ink',
  dark: 'border-0 bg-ink text-white hover:bg-ink-hover hover:text-white',
  danger: 'border-0 bg-danger text-white hover:bg-danger-hover hover:text-white',
  dangerOutline: 'border border-danger-line bg-surface text-danger-text hover:bg-danger-tint hover:text-danger-text',
} as const;

const sizes = {
  md: 'h-12 px-[22px] text-[15px]',
  sm: 'h-10 px-4 text-[14px]',
} as const;

type ButtonVariant = keyof typeof variants;
type ButtonSize = keyof typeof sizes;

export function buttonClass(variant: ButtonVariant, size: ButtonSize = 'md') {
  return cn(base, variants[variant], sizes[size]);
}

interface ButtonProps extends ComponentProps<'button'> {
  variant: ButtonVariant;
  size?: ButtonSize;
}

export function Button({ variant, size = 'md', className, type = 'button', ...props }: ButtonProps) {
  return <button type={type} className={cn(buttonClass(variant, size), className)} {...props} />;
}

export const iconButtonClass =
  'box-border inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line-strong bg-surface p-0 text-ink transition-colors hover:bg-paper hover:text-ink disabled:cursor-default disabled:opacity-50 [&_svg]:size-4';

interface IconButtonProps extends Omit<ComponentProps<'button'>, 'aria-label'> {
  label: string;
}

export function IconButton({ label, className, type = 'button', title, ...props }: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      title={title ?? label}
      className={cn(iconButtonClass, className)}
      {...props}
    />
  );
}

export function TextButton({ className, type = 'button', ...props }: ComponentProps<'button'>) {
  return (
    <button
      type={type}
      className={cn(
        'cursor-pointer border-0 bg-transparent p-0 font-[inherit] text-[14px] font-semibold text-ink underline hover:text-accent-ink disabled:cursor-default disabled:opacity-50',
        className,
      )}
      {...props}
    />
  );
}
