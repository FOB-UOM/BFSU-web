import React from 'react';

export const Card = ({ children, className = '', interactive, hover, glow, ...props }) => (
    <div className={`panel relative ${interactive || hover ? 'panel-link' : ''} ${className}`} {...props}>
        <div className="flex h-full flex-col">{children}</div>
    </div>
);

export const CardHeader = ({ children, className = '', ...props }) => (
    <div className={`p-6 pb-3 sm:p-8 sm:pb-4 ${className}`} {...props}>{children}</div>
);
export const CardContent = ({ children, className = '', ...props }) => (
    <div className={`flex-grow p-6 pt-0 sm:p-8 sm:pt-0 ${className}`} {...props}>{children}</div>
);
export const CardFooter = ({ children, className = '', ...props }) => (
    <div className={`mt-auto p-6 pt-0 sm:p-8 sm:pt-0 ${className}`} {...props}>{children}</div>
);
