import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, LoaderCircle } from 'lucide-react';
import { isExternal } from '../../utils/format';

/**
 * One button for the whole site.
 *   variant : primary (filled) | secondary (outlined) | ghost (text link style)
 *   size    : sm | md | lg
 *   arrow   : true  -> "arrow shift" micro-interaction (the arrow slides out, a second one slides in)
 *   to      : internal route  -> <Link>
 *   href    : external URL    -> <a target="_blank" rel="noopener noreferrer"> (automatic)
 *   neither -> <button>
 * On the always-dark hero/anniversary regions wrap in `.scope-dark` and the tokens flip automatically.
 */
const VARIANTS = {
    primary:
        'bg-bfsu-btn text-bfsu-btn-fg shadow-soft hover:bg-bfsu-btn-hover hover:shadow-lift border border-transparent',
    secondary:
        'border border-bfsu-line-strong text-bfsu-ink bg-transparent hover:bg-bfsu-btn hover:text-bfsu-btn-fg hover:border-transparent',
    ghost: 'text-bfsu-gold-text hover:text-bfsu-ink border border-transparent px-0',
};
const SIZES = {
    sm: 'h-10 px-5 text-xs',
    md: 'h-12 px-7 text-sm',
    lg: 'h-14 px-9 text-sm',
};

const ArrowShift = ({ external }) => {
    const Icon = external ? ArrowUpRight : ArrowRight;
    const out = external ? 'group-hover:translate-x-full group-hover:-translate-y-full' : 'group-hover:translate-x-full';
    const inn = external ? '-translate-x-full translate-y-full group-hover:translate-x-0 group-hover:translate-y-0' : '-translate-x-full group-hover:translate-x-0';
    return (
        <span aria-hidden="true" className="relative inline-block h-4 w-4 shrink-0 overflow-hidden">
            <Icon size={16} className={`absolute inset-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${out}`} />
            <Icon size={16} className={`absolute inset-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${inn}`} />
        </span>
    );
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
        'group inline-flex select-none items-center justify-center gap-2 rounded-full font-semibold uppercase tracking-wider',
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
            {loading ? <LoaderCircle size={16} className="animate-spin" aria-hidden="true" /> : arrow && <ArrowShift external={external} />}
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
