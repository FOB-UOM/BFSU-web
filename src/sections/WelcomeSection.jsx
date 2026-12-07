import React from 'react';
import { Container } from '../components/ui/Container';
import { Typography, Eyebrow } from '../components/ui/Typography';
import { Reveal } from '../components/ui/Reveal';
import { siteConfig } from '../data/siteConfig';

export const WelcomeSection = () => (
    <section className="relative py-16 sm:py-24">
        <Container>
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
                <Reveal className="lg:col-span-7">
                    <Eyebrow>The Faculty</Eyebrow>
                    <Typography variant="h2" className="mb-8">{siteConfig.faculty.title}</Typography>
                    <Typography variant="lead" className="text-bfsu-muted">{siteConfig.faculty.description}</Typography>
                </Reveal>
                <Reveal delay={100} className="lg:col-span-5">
                    <figure className="overflow-hidden rounded-2xl border border-bfsu-line shadow-lift">
                        <img
                            src="/images/faculty.webp"
                            alt="The Faculty of Business building at the University of Moratuwa, seen through palm trees from the campus path."
                            width="900"
                            height="900"
                            loading="lazy"
                            decoding="async"
                            className="aspect-[4/5] w-full object-cover"
                        />
                    </figure>
                </Reveal>
            </div>
        </Container>
    </section>
);
