import React from 'react';
import { Container } from '../components/ui/Container';
import { Grid } from '../components/ui/Grid';
import { Typography, Eyebrow } from '../components/ui/Typography';
import { PageHeader } from '../components/ui/PageHeader';
import { Monogram } from '../components/ui/Monogram';
import { Reveal } from '../components/ui/Reveal';
import { siteConfig } from '../data/siteConfig';
import { committeeData } from '../data/committeeData';
import { usePageMeta } from '../utils/usePageMeta';

const Officials = ({ officials }) => (
    <Grid cols={1} sm={2} lg={3} gap={5}>
        {officials.map((o, i) => (
            <Reveal key={o.role + o.name} delay={i * 60}>
                <div className="group flex h-full items-center gap-5 rounded-2xl border border-bfsu-line bg-bfsu-surface p-5 shadow-soft transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-bfsu-line-strong">
                    <Monogram name={o.name} photo={o.photo} />
                    <div className="min-w-0">
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-bfsu-gold-text">{o.role}</p>
                        <p className="mt-1 text-lg font-medium leading-snug text-bfsu-ink">{o.name}</p>
                    </div>
                </div>
            </Reveal>
        ))}
    </Grid>
);

const Executives = ({ executives }) => (
    <Grid cols={1} sm={2} md={3} lg={4} gap={4}>
        {executives.map((m, i) => (
            <Reveal key={m.name} delay={i * 50}>
                <div className="flex items-center gap-4 rounded-xl border border-bfsu-line bg-bfsu-surface px-4 py-3 transition-colors duration-300 hover:border-bfsu-line-strong">
                    <Monogram name={m.name} photo={m.photo} size="sm" />
                    <p className="font-medium text-bfsu-ink">{m.name}</p>
                </div>
            </Reveal>
        ))}
    </Grid>
);

export const AboutUs = () => {
    usePageMeta({
        title: 'About Us',
        description: 'About the Business Faculty Students’ Union, University of Moratuwa — and the committee for the 2026 academic year.',
    });
    const { current, past } = committeeData;

    return (
        <>
            <PageHeader eyebrow="About" title="About Us" />

            <section className="pb-16 sm:pb-24">
                <Container>
                    <Reveal className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
                        <div className="lg:col-span-7">
                            <Typography variant="lead" className="text-bfsu-muted">{siteConfig.union.description}</Typography>
                        </div>
                        <figure className="overflow-hidden rounded-2xl border border-bfsu-line shadow-lift lg:col-span-5">
                            <img
                                src="/images/faculty.webp"
                                alt="The Faculty of Business building at the University of Moratuwa, seen through palm trees from the campus path."
                                width="900"
                                height="900"
                                loading="lazy"
                                decoding="async"
                                className="aspect-[5/4] w-full object-cover"
                            />
                        </figure>
                    </Reveal>
                </Container>
            </section>

            <section className="border-t border-bfsu-line bg-bfsu-subtle/50 py-16 sm:py-24">
                <Container>
                    <Reveal className="mb-10 sm:mb-12">
                        <Eyebrow>{current.label}</Eyebrow>
                        <Typography variant="h2">
                            Board of <span className="text-bfsu-gold-text">Officials</span>
                        </Typography>
                        <Typography variant="p" className="mt-4 max-w-2xl">
                            The leadership team dedicated to the {current.label.replace(' academic year', '')} academic year.
                        </Typography>
                    </Reveal>
                    <Officials officials={current.officials} />

                    <Reveal className="mb-8 mt-16 sm:mt-20">
                        <Typography variant="h3" tone="accent">Executive Members</Typography>
                    </Reveal>
                    <Executives executives={current.executives} />
                </Container>
            </section>

            {past.length > 0 && (
                <section className="py-16 sm:py-24">
                    <Container>
                        <Reveal className="mb-10">
                            <Eyebrow>Archive</Eyebrow>
                            <Typography variant="h2">Past committees</Typography>
                        </Reveal>
                        <div className="space-y-14">
                            {past.map((term) => (
                                <div key={term.label}>
                                    <Typography variant="h4" tone="accent" className="mb-6">{term.label}</Typography>
                                    <Officials officials={term.officials} />
                                    <div className="mt-6"><Executives executives={term.executives} /></div>
                                </div>
                            ))}
                        </div>
                    </Container>
                </section>
            )}
        </>
    );
};
