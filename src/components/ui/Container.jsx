import React from 'react';

export const Container = ({ children, className = '', as: Tag = 'div', ...props }) => (
    <Tag className={`frame ${className}`} {...props}>
        {children}
    </Tag>
);
