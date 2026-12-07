import React from 'react';
import { Container } from '../components/ui/Container';
import { Typography, Eyebrow } from '../components/ui/Typography';
import { Button } from '../components/ui/Button';
import { Reveal } from '../components/ui/Reveal';
import { siteConfig } from '../data/siteConfig';

export const AboutSection = () => (
    <section id="about" className="relative border-y border-bfsu-line bg-bfsu-subtle/50 py-16 sm:py-24">
        <Container>
            <Reveal className="grid gap-8 lg:grid-cols-12 lg:gap-16">
                <div className="lg:col-span-4">
                    <Eyebrow>Who we are</Eyebrow>
                    <Typography variant="h2">{siteConfig.union.title}</Typography>
                </div>
                <div className="lg:col-span-8">
                    <Typography variant="lead" className="text-bfsu-muted">{siteConfig.union.description}</Typography>
                    <div className="mt-8">
                        <Button to="/about" variant="secondary" arrow>Meet the team</Button>
                    </div>
                </div>
            </Reveal>
        </Container>
    </section>
);
