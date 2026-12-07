import React from 'react';
import { Container } from './Container';
import { Typography, Eyebrow } from './Typography';

/** Shared header for inner pages: eyebrow, <h1>, optional lead paragraph. */
export const PageHeader = ({ eyebrow, title, lead, children, align = 'left' }) => (
    <header className="page-glow relative pb-10 pt-32 sm:pb-14 sm:pt-40">
        <Container>
            <div className={`animate-rise ${align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}`}>
                {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
                <Typography variant="h1">{title}</Typography>
                {lead && <Typography variant="lead" className="mt-5">{lead}</Typography>}
                {children}
            </div>
        </Container>
    </header>
);
