import React from 'react';
import { Container } from '../components/ui/Container';
import { Typography, Eyebrow } from '../components/ui/Typography';
import { Button } from '../components/ui/Button';
import { Reveal } from '../components/ui/Reveal';
import { NewsRow } from '../components/NewsRow';
import { getNews } from '../utils/content';

export const NewsSection = () => {
    const items = getNews().filter((n) => n.showOnHome !== false).slice(0, 2);
    return (
        <section className="relative border-y border-bfsu-line bg-bfsu-subtle/50 py-16 sm:py-24">
            <Container>
                <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
                    <Reveal className="lg:col-span-4">
                        <Eyebrow>Latest</Eyebrow>
                        <Typography variant="h2">
                            News & <span className="text-bfsu-gold-text">Announcements</span>
                        </Typography>
                        <Typography variant="p" className="mb-8 mt-5">
                            Official announcements, academic schedules, and important faculty notices.
                        </Typography>
                        <Button to="/news" arrow>See all news</Button>
                    </Reveal>

                    <div className="lg:col-span-8">
                        {items.map((item, i) => (
                            <Reveal key={item.slug} delay={i * 80}>
                                <NewsRow item={item} compact />
                            </Reveal>
                        ))}
                    </div>
                </div>
            </Container>
        </section>
    );
};
