import React from 'react';
import { Container } from '../components/ui/Container';
import { Typography, Eyebrow } from '../components/ui/Typography';
import { Button } from '../components/ui/Button';
import { usePageMeta } from '../utils/usePageMeta';

export const NotFoundPage = ({ what = 'page', backTo = '/', backLabel = 'Back to Home' }) => {
    usePageMeta({ title: 'Not found' });
    return (
        <section className="page-glow flex min-h-[70vh] items-center pb-20 pt-40">
            <Container>
                <div className="max-w-2xl animate-rise">
                    <Eyebrow>Error 404</Eyebrow>
                    <Typography variant="h1">We couldn’t find that {what}.</Typography>
                    <Typography variant="lead" className="mt-5">
                        The link may be out of date, or the {what} may have moved.
                    </Typography>
                    <div className="mt-9 flex flex-wrap gap-4">
                        <Button to={backTo} arrow>{backLabel}</Button>
                        {backTo !== '/' && <Button to="/" variant="secondary">Home</Button>}
                    </div>
                </div>
            </Container>
        </section>
    );
};
