import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, LoaderCircle } from 'lucide-react';
import { isExternal } from '../../utils/format';

/**
 * One button for the whole site.
 *   variant : primary (filled) | secondary (tinted) | ghost (text link style)
 *   size    : sm | md | lg
 *   arrow   : direction marker for external destinations
 *   to      : internal route  -> <Link>
 *   href    : external URL    -> <a target="_blank" rel="noopener noreferrer"> (automatic)
 *   neither -> <button>
 * On the always-dark hero/anniversary regions wrap in `.scope-dark` and the tokens flip automatically.
 */
const VARIANTS = {
    primary:
        'bg-bfsu-btn text-bfsu-btn-fg hover:bg-bfsu-btn-hover border border-transparent',
    secondary:
        'text-bfsu-ink hover:text-bfsu-gold-text',
    ghost: 'text-bfsu-gold-text hover:text-bfsu-ink border border-transparent px-0',
};
const SIZES = {
    sm: 'h-10 px-5 text-xs',
    md: 'h-12 px-7 text-sm',
    lg: 'h-14 px-9 text-sm',
};

export const Button = ({
    variant = 'primary',
    size = 'md',
    arrow = false,
    loading = false,
    to,
    href,
    className = '',
    children,
    ...props
}) => {
    const external = href ? isExternal(href) : false;
    const classes = [
        'group action inline-flex select-none items-center justify-center gap-4 font-semibold',
        'action-' + variant,
        'transition-[background-color,color,box-shadow,transform,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
        'hover:-translate-y-px active:translate-y-0 active:scale-[0.98]',
        'disabled:pointer-events-none disabled:opacity-60',
        VARIANTS[variant],
        variant === 'ghost' ? 'h-auto py-1 text-xs' : SIZES[size],
        className,
    ].join(' ');

    const content = (
        <>
            <span>{children}</span>
            {loading ? <LoaderCircle size={16} className="animate-spin" aria-hidden="true" /> : arrow && external && <ArrowUpRight size={16} aria-hidden />}
        </>
    );

    if (to) return <Link to={to} className={classes} {...props}>{content}</Link>;
    if (href) {
        return (
            <a
                href={href}
                className={classes}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                {...props}
            >
                {content}
                {external && <span className="sr-only"> (opens in a new tab)</span>}
            </a>
        );
    }
    return (
        <button type="button" className={classes} disabled={loading || props.disabled} {...props}>
            {content}
        </button>
    );
};
