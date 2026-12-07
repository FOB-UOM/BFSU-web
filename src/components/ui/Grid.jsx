import React from 'react';

// IMPORTANT: Tailwind's scanner cannot see class names built with template strings
// (`md:${x}` or `gap-${n}`) — they get purged from the production CSS. Every class
// below is written out in full on purpose. Do not "simplify" these maps.
const COLS = { 1: 'grid-cols-1', 2: 'grid-cols-2', 3: 'grid-cols-3', 4: 'grid-cols-4', 5: 'grid-cols-5', 6: 'grid-cols-6' };
const SM = { 1: 'sm:grid-cols-1', 2: 'sm:grid-cols-2', 3: 'sm:grid-cols-3', 4: 'sm:grid-cols-4', 5: 'sm:grid-cols-5', 6: 'sm:grid-cols-6' };
const MD = { 1: 'md:grid-cols-1', 2: 'md:grid-cols-2', 3: 'md:grid-cols-3', 4: 'md:grid-cols-4', 5: 'md:grid-cols-5', 6: 'md:grid-cols-6' };
const LG = { 1: 'lg:grid-cols-1', 2: 'lg:grid-cols-2', 3: 'lg:grid-cols-3', 4: 'lg:grid-cols-4', 5: 'lg:grid-cols-5', 6: 'lg:grid-cols-6' };
const XL = { 1: 'xl:grid-cols-1', 2: 'xl:grid-cols-2', 3: 'xl:grid-cols-3', 4: 'xl:grid-cols-4', 5: 'xl:grid-cols-5', 6: 'xl:grid-cols-6' };
const GAP = { 0: 'gap-0', 2: 'gap-2', 3: 'gap-3', 4: 'gap-4', 5: 'gap-5', 6: 'gap-6', 8: 'gap-8', 10: 'gap-10', 12: 'gap-12', 16: 'gap-16' };

export const Grid = ({ children, cols = 1, sm, md, lg, xl, gap = 6, className = '', ...props }) => {
    const classes = ['grid', GAP[gap] || GAP[6], COLS[cols], sm && SM[sm], md && MD[md], lg && LG[lg], xl && XL[xl], className]
        .filter(Boolean)
        .join(' ');
    return (
        <div className={classes} {...props}>
            {children}
        </div>
    );
};
