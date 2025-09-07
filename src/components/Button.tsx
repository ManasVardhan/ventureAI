import React from 'react';
interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
}
export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  onClick,
  type = 'button'
}: ButtonProps) => {
  const baseStyles = 'font-medium rounded-md transition-all';
  const variantStyles = {
    primary: 'bg-gradient-to-r from-emerald-500 to-emerald-700 text-white hover:opacity-90',
    secondary: 'bg-navy-800 text-white hover:bg-navy-700',
    outline: 'border-2 border-emerald-500 text-emerald-600 hover:bg-emerald-50'
  };
  const sizeStyles = {
    sm: 'px-4 py-1.5 text-sm',
    md: 'px-6 py-2.5',
    lg: 'px-8 py-3 text-lg'
  };
  return <button type={type} className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`} onClick={onClick}>
      {children}
    </button>;
};