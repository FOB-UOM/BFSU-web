import React from 'react';
import { Container } from '../components/ui/Container';
import { Typography, Eyebrow } from '../components/ui/Typography';
import { PageHeader } from '../components/ui/PageHeader';
import { Reveal } from '../components/ui/Reveal';
import { Button } from '../components/ui/Button';
import { siteConfig } from '../data/siteConfig';
import { committeeData } from '../data/committeeData';
import { usePageMeta } from '../utils/usePageMeta';

const PosterCard = ({ item, priority = false }) => (
    <a
        href={item.poster}
        target="_blank"
        rel="noopener noreferrer"
        className="group block overflow-hidden rounded-2xl border border-bfsu-line shadow-lift"
    >
        <img
            src={item.poster}
            alt={item.alt}
            width={item.width}
            height={item.height}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            className="mx-auto h-auto w-full max-w-md transition-transform duration-700 group-hover:scale-[1.015]"
        />
        <span className="sr-only">Open the full-size poster in a new tab</span>
    </a>
);

export const AboutUs = () => {
    usePageMeta({ title: 'About Us', description: 'About the Business Faculty Students’ Union, University of Moratuwa, and its committee.' });
    const { show, current, archive, seniorAdvisor } = committeeData;

    return (
        <>
            <PageHeader eyebrow="About" title="About Us" />

            <section className="pb-16 sm:pb-24">
                <Container>
                    <Reveal className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
                        <div className="lg:col-span-7">
                            <Typography variant="lead" className="text-bfsu-muted">{siteConfig.union.description}</Typography>
                            <p className="mt-6 max-w-xl rounded-2xl border border-bfsu-line bg-bfsu-surface p-5 text-sm leading-relaxed text-bfsu-muted">{siteConfig.disclaimer}</p>
                            <div className="mt-7 flex flex-wrap gap-3">
                                <Button to="/societies#bfsu" arrow>About BFSU</Button>
                                <Button to="/contact" variant="secondary">Contact the union</Button>
                            </div>
                        </div>
                        <figure className="overflow-hidden rounded-2xl border border-bfsu-line shadow-lift lg:col-span-5">
                            <img src="/images/campus/fob-students.webp" alt="Faculty of Business students standing together on the campus lawn." width="1140" height="400" loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" />
                            <figcaption className="border-t border-bfsu-line bg-bfsu-surface px-4 py-2 text-xs text-bfsu-muted">Photo: Faculty of Business, University of Moratuwa (uom.lk/business)</figcaption>
                        </figure>
                    </Reveal>
                </Container>
            </section>

            {show && (
                <section aria-labelledby="committee-heading" className="border-t border-bfsu-line bg-bfsu-subtle/50 py-16 sm:py-24">
                    <Container>
                        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
                            <Reveal className="lg:col-span-5">
                                <Eyebrow>{current.label}</Eyebrow>
                                <Typography variant="h2" id="committee-heading">The <span className="text-bfsu-gold-text">committee</span></Typography>
                                <Typography variant="p" className="mt-4">
                                    The union&apos;s office bearers and committee are announced each academic year on the official poster.
                                </Typography>
                                {seniorAdvisor && (
                                    <p className="mt-6 text-sm text-bfsu-muted">
                                        <span className="font-semibold text-bfsu-ink">{seniorAdvisor.role}:</span> {seniorAdvisor.name} ·{' '}
                                        <a className="link-underline font-semibold text-bfsu-gold-text" href={`mailto:${seniorAdvisor.email}`}>{seniorAdvisor.email}</a>
                                    </p>
                                )}
                                <div className="mt-6 flex flex-wrap gap-3">
                                    <Button to="/contact" variant="secondary" size="sm" arrow>Contact the union</Button>
                                </div>
                            </Reveal>

                            <Reveal delay={100} className="lg:col-span-7">
                                {current.poster ? (
                                    <div className="mx-auto max-w-md">
                                        <PosterCard item={current} priority />
                                        <p className="mt-3 text-center text-xs text-bfsu-muted">Select the poster to open it full size.</p>
                                    </div>
                                ) : (
                                    <div className="mx-auto flex min-h-[18rem] max-w-lg flex-col items-center justify-center rounded-2xl border border-dashed border-bfsu-line-strong bg-bfsu-surface px-8 py-12 text-center shadow-soft">
                                        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-bfsu-gold-text">To be announced</p>
                                        <p className="mt-3 max-w-sm text-bfsu-muted">{current.pendingMessage}</p>
                                        <div className="mt-6">
                                            <Button href={siteConfig.social.facebook.url} variant="secondary" size="sm" arrow>Follow announcements</Button>
                                        </div>
                                    </div>
                                )}

                                {archive?.length > 0 && (
                                    <details className="mx-auto mt-8 max-w-lg rounded-2xl border border-bfsu-line bg-bfsu-surface p-5">
                                        <summary className="cursor-pointer text-xs font-semibold uppercase tracking-[0.18em] text-bfsu-ink hover:text-bfsu-gold-text">
                                            Archive: previous committee posters ({archive.length})
                                        </summary>
                                        <div className="mt-5 space-y-6 border-t border-bfsu-line pt-5">
                                            {archive.map((item) => (
                                                <div key={item.label}>
                                                    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-bfsu-muted">{item.label}</p>
                                                    <PosterCard item={item} />
                                                    <p className="mt-2 text-center text-xs text-bfsu-muted">Archived poster — not the current committee. Select to open full size.</p>
                                                </div>
                                            ))}
                                        </div>
                                    </details>
                                )}
                            </Reveal>
                        </div>
                    </Container>
                </section>
            )}
        </>
    );
};
