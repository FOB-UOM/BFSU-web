import React from 'react';
import { Container } from '../components/ui/Container';
import { Typography, Eyebrow } from '../components/ui/Typography';
import { Reveal } from '../components/ui/Reveal';
import { siteConfig } from '../data/siteConfig';

export const WelcomeSection = () => (
    <section className="relative py-16 sm:py-24">
        <Container>
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
                <Reveal className="lg:col-span-6">
                    <Eyebrow>The Faculty</Eyebrow>
                    <Typography variant="h2" className="mb-8">{siteConfig.faculty.title}</Typography>
                    <Typography variant="lead" className="text-bfsu-muted">{siteConfig.faculty.description}</Typography>
                </Reveal>
                <Reveal delay={100} className="lg:col-span-6">
                    <figure className="overflow-hidden rounded-2xl border border-bfsu-line bg-bfsu-surface shadow-lift">
                        <img
                            src="/images/campus/batch26-welcome.webp"
                            alt="Faculty of Business welcome entrance decorated for Batch 26, reading 'Welcome FOB UOM — Transforming Business Through Innovation — Batch 26'."
                            width="565"
                            height="353"
                            loading="lazy"
                            decoding="async"
                            className="h-auto w-full object-contain"
                        />
                        <figcaption className="border-t border-bfsu-line bg-bfsu-surface px-4 py-2.5 text-xs text-bfsu-muted">
                            Batch 26 welcome entrance at the Faculty of Business, University of Moratuwa. Photo: BFSU.
                        </figcaption>
                    </figure>
                </Reveal>
            </div>
        </Container>
    </section>
);
