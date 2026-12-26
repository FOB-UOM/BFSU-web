import { Snow } from '../Snow';
import React from 'react';
import { Container } from './Container';
import { Typography } from './Typography';

/** Shared header for inner pages: <h1>, optional lead paragraph. */
export const PageHeader = ({ title, lead, media, mediaFirst = false, children, className = '', align = 'left' }) => (
    <header className={`page-title ${className}`}>
        <Snow />
        <Container className={media ? 'page-spread' : ''}>
            {mediaFirst && media}
            <div className={`page-intro animate-rise ${align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}`}>
                <Typography variant="h1">{title}</Typography>
                {lead && <Typography variant="lead" className="mt-5">{lead}</Typography>}
                {children}
            </div>
            {!mediaFirst && media}
        </Container>
    </header>
);
