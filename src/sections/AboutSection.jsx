import React from 'react';
import { Container } from '../components/ui/Container';
import { Typography } from '../components/ui/Typography';
import { Button } from '../components/ui/Button';
import { Reveal } from '../components/ui/Reveal';
import { siteConfig } from '../data/siteConfig';

export const AboutSection = () => (
    <section id="about" className="union-lead">
        <Container>
            <Reveal>
                <Typography variant="h2"><span className="section-line">Your</span>{' '}<span className="section-line">representatives</span></Typography>
            </Reveal>
            <Reveal delay={70}>
                <Typography variant="lead">{siteConfig.union.description}</Typography>
                <div className="mt-8 flex flex-wrap gap-6">
                    <Button to="/about#committee" variant="ghost" arrow>Meet the committee</Button>
                    <Button to="/about#role" variant="ghost" arrow>What we do</Button>
                    <Button to="/support" variant="ghost" arrow>Student support</Button>
                </div>
            </Reveal>
        </Container>
    </section>
);
