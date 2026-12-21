const variants = {
    primary:
        'bg-accent text-accentContrast hover:opacity-90 shadow-[0_8px_24px_-6px_rgb(var(--accent)/0.45)] border border-transparent',
    outline:
        'border border-white/15 bg-white/[0.03] text-white hover:border-accent/70 hover:text-accent hover:bg-accent/10',
    dark:
        'bg-white/[0.05] text-gray-200 hover:text-white hover:bg-white/[0.09] border border-white/10 hover:border-accent/40',
};

const sizes = {
    sm: 'px-3.5 sm:px-4 py-2 sm:py-2.5 text-sm',
    md: 'px-5 sm:px-7 py-2.5 sm:py-3.5 text-sm sm:text-base',
    lg: 'px-6 sm:px-7 py-3 sm:py-3.5 text-sm sm:text-base',
    nav: 'px-4 py-2 text-sm',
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
        'inline-flex items-center justify-center gap-2 rounded-xl font-semibold tracking-tight',
        'transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0',
        'disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0',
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
