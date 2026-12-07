import React from 'react';

// lucide-react v1 no longer ships brand icons, so these two marks are inlined (24×24, currentColor).
export const FacebookIcon = ({ size = 20, ...props }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" {...props}>
        <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.9v3h2.6V21h3z" />
    </svg>
);

export const LinkedInIcon = ({ size = 20, ...props }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" {...props}>
        <path d="M4.5 9h3.7v11.5H4.5V9zm1.85-5.5a2.15 2.15 0 1 1 0 4.3 2.15 2.15 0 0 1 0-4.3zM10.5 9h3.5v1.6h.05c.5-.95 1.7-1.95 3.5-1.95 3.7 0 4.4 2.4 4.4 5.6v6.25h-3.7v-5.5c0-1.3 0-3-1.85-3s-2.15 1.45-2.15 2.9v5.6H10.5V9z" />
    </svg>
);
