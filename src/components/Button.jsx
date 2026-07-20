import React, { useRef } from 'react';
import { Link } from 'react-router-dom';

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  to,
  onClick,
  icon,
  iconPosition = 'left',
  fullWidth = false,
  loading = false,
  type = 'button',
  className = '',
  disabled = false,
  ...rest
}) => {
  const btnRef = useRef(null);

  // ─── Variant Styles ─────────────────────────
  const variants = {
    primary:
      'bg-primary text-white hover:bg-primary-600 active:bg-primary-700 shadow-sm hover:shadow-md',
    secondary:
      'bg-gray-100 text-text-primary hover:bg-gray-200 active:bg-gray-300',
    outline:
      'bg-transparent border-2 border-primary text-primary hover:bg-primary/5 active:bg-primary/10',
    ghost:
      'bg-transparent text-primary hover:bg-primary/5 active:bg-primary/10',
  };

  // ─── Size Styles ────────────────────────────
  const sizes = {
    sm: 'px-4 py-2 text-xs rounded-lg gap-1.5',
    md: 'px-5 py-2.5 text-sm rounded-xl gap-2',
    lg: 'px-7 py-3.5 text-base rounded-xl gap-2.5',
  };

  // ─── Combined Classes ───────────────────────
  const baseClasses = [
    'inline-flex items-center justify-center font-semibold',
    'transition-all duration-300 ease-out',
    'btn-ripple cursor-pointer',
    'disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none',
    variants[variant] || variants.primary,
    sizes[size] || sizes.md,
    fullWidth ? 'w-full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  // ─── Ripple Effect ──────────────────────────
  const handleRipple = (e) => {
    const btn = btnRef.current;
    if (!btn) return;

    const circle = document.createElement('span');
    const diameter = Math.max(btn.clientWidth, btn.clientHeight);
    const radius = diameter / 2;

    const rect = btn.getBoundingClientRect();
    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${e.clientX - rect.left - radius}px`;
    circle.style.top = `${e.clientY - rect.top - radius}px`;
    circle.classList.add('ripple-effect', 'animate-ripple');

    // Remove old ripples
    const ripple = btn.querySelector('.ripple-effect');
    if (ripple) ripple.remove();

    btn.appendChild(circle);
    setTimeout(() => circle.remove(), 600);
  };

  const handleClick = (e) => {
    if (loading || disabled) return;
    handleRipple(e);
    if (onClick) onClick(e);
  };

  // ─── Loading Spinner ────────────────────────
  const spinner = (
    <svg
      className="animate-spin h-4 w-4"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  );

  // ─── Content ────────────────────────────────
  const content = (
    <>
      {loading && spinner}
      {!loading && icon && iconPosition === 'left' && (
        <span className="flex-shrink-0">{icon}</span>
      )}
      {children && <span>{children}</span>}
      {!loading && icon && iconPosition === 'right' && (
        <span className="flex-shrink-0">{icon}</span>
      )}
    </>
  );

  // ─── Render as Link ─────────────────────────
  if (to && !disabled && !loading) {
    return (
      <Link
        ref={btnRef}
        to={to}
        className={baseClasses}
        onClick={handleRipple}
        {...rest}
      >
        {content}
      </Link>
    );
  }

  // ─── Render as Button ───────────────────────
  return (
    <button
      ref={btnRef}
      type={type}
      className={baseClasses}
      onClick={handleClick}
      disabled={disabled || loading}
      {...rest}
    >
      {content}
    </button>
  );
};

export default Button;
