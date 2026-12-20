import React from 'react';

const variants = {
    primary:
        'bg-accent text-accentContrast hover:bg-accent/80 shadow-[0_0_15px_rgb(var(--accent)/0.4)] border border-transparent',
    outline:
        'border-2 border-accent/50 text-accent hover:bg-accent/10 hover:border-accent shadow-[0_0_10px_rgb(var(--accent)/0.2)]',
    dark:
        'bg-gray-800 text-white hover:bg-gray-700 border border-accent/30 hover:border-accent shadow-[0_0_10px_rgb(var(--accent)/0.2)]',
};

const sizes = {
    sm: 'px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base',
    md: 'px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base',
    lg: 'px-6 sm:px-8 md:px-10 py-3 sm:py-4 md:py-5 text-base sm:text-lg',
    nav: 'px-6 py-2 text-sm sm:text-base',
};

function Button({
    children,
    variant = 'primary',
    size = 'md',
    fullWidth = false,
    href,
    download,
    target,
    rel,
    type = 'button',
    disabled = false,
    onClick,
    className = '',
    ...props
}) {
    const baseClasses = [
        'inline-flex items-center justify-center gap-2 rounded-lg font-semibold',
        'transition-all duration-300 transform hover:scale-105',
        'disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100',
        variants[variant] || variants.primary,
        sizes[size] || sizes.md,
        fullWidth ? 'w-full' : '',
        className,
    ]
        .filter(Boolean)
        .join(' ');

    if (href) {
        return (
            <a
                href={href}
                download={download}
                target={target}
                rel={rel}
                onClick={onClick}
                className={baseClasses}
                {...props}
            >
                {children}
            </a>
        );
    }

    return (
        <button
            type={type}
            disabled={disabled}
            onClick={onClick}
            className={baseClasses}
            {...props}
        >
            {children}
        </button>
    );
}

export default Button;
