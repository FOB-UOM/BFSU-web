import React from 'react';

export const Container = ({ children, className = '', as: Tag = 'div', ...props }) => (
    <Tag className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${className}`} {...props}>
        {children}
    </Tag>
);
