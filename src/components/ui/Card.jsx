import React from 'react';

/**
 * Surface card. `interactive` adds the hover lift + gold border (use together with a
 * stretched link inside — see NewsPage/EventsPage — so the whole card is clickable).
 * The ambient glow now fills the card (inset-0) so there is no horizontal seam.
 */
export const Card = ({ children, className = '', interactive = false, hover, glow = true, ...props }) => {
    const isInteractive = interactive || hover === true;
    const hoverClass = isInteractive
        ? 'transition-[transform,border-color,box-shadow,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-bfsu-line-strong hover:shadow-lift focus-within:border-bfsu-line-strong'
        : '';
    return (
        <div
            className={`relative overflow-hidden rounded-2xl border border-bfsu-line bg-bfsu-surface shadow-soft ${hoverClass} ${className}`}
            {...props}
        >
            {glow && (
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.10),transparent_65%)]"
                />
            )}
            <div className="relative z-10 flex h-full w-full flex-col">{children}</div>
        </div>
    );
};

export const CardHeader = ({ children, className = '', ...props }) => (
    <div className={`p-6 pb-3 sm:p-8 sm:pb-4 ${className}`} {...props}>{children}</div>
);
export const CardContent = ({ children, className = '', ...props }) => (
    <div className={`flex-grow p-6 pt-0 sm:p-8 sm:pt-0 ${className}`} {...props}>{children}</div>
);
export const CardFooter = ({ children, className = '', ...props }) => (
    <div className={`mt-auto p-6 pt-0 sm:p-8 sm:pt-0 ${className}`} {...props}>{children}</div>
);
