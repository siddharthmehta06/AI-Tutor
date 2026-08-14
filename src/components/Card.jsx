import React from 'react';

export function Card({
  children,
  interactive = false,
  onClick,
  className = '',
  id,
  style = {},
  ...props
}) {
  const cardClass = `ui-card ${interactive ? 'ui-card-interactive' : ''} ${className}`;
  return (
    <div
      className={cardClass}
      onClick={interactive ? onClick : undefined}
      id={id}
      style={style}
      {...props}
    >
      {children}
    </div>
  );
}
