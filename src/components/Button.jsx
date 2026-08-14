import React from 'react';

export function Button({
  children,
  variant = 'primary',
  icon: Icon,
  onClick,
  disabled = false,
  className = '',
  id,
  type = 'button',
  ...props
}) {
  const baseClass = variant === 'icon' ? 'btn btn-icon' : `btn btn-${variant}`;
  return (
    <button
      type={type}
      className={`${baseClass} ${className}`}
      onClick={onClick}
      disabled={disabled}
      id={id}
      {...props}
    >
      {Icon && <Icon size={18} />}
      {children}
    </button>
  );
}
