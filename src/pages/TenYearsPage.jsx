import React from 'react';
import { Link } from 'react-router-dom';
import { Container } from '../components/ui/Container';
import { PageHeader } from '../components/ui/PageHeader';
import { Reveal } from '../components/ui/Reveal';
import { Button } from '../components/ui/Button';
import { Typography } from '../components/ui/Typography';
import { AnniversaryCountdown } from '../components/AnniversaryCountdown';
import { useAnniversaryDays } from '../sections/AnniversarySection';
import { siteConfig } from '../data/siteConfig';
import { faculty, timeline } from '../data/facultyData';
import { usePageMeta } from '../utils/usePageMeta';

export const TenYearsPage = () => {
    usePageMeta({ title: '10 years, 2017–2027', description: 'Ten years of the Faculty of Business, University of Moratuwa: the verified timeline from the 1998 Department of Management of Technology to the tenth anniversary on 8 February 2027.' });
    const days = useAnniversaryDays();
    const { anniversary } = siteConfig;
    return (
        <>
            <PageHeader title="Ten years of the Faculty of Business" lead={anniversary.body}>
                <div className="milestone mt-8 grid gap-6 lg:grid-cols-12 lg:items-end">
                    <div className="lg:col-span-5">
                        {days > 0 ? (
                            <p>
                                <span className="block font-serif text-6xl font-normal tracking-tight text-bfsu-gold-text sm:text-7xl">{days}</span>
                                <span className="mt-1 block text-xs font-semibold text-bfsu-muted">
                                    days until 8 February 2027
                                </span>
                            </p>
                        ) : (
                            <p className="text-2xl font-semibold text-bfsu-gold-text">Ten years since 8 February 2017</p>
                        )}
                        <p className="mt-3 max-w-sm text-sm text-bfsu-muted">
                            Faculty established on 8 February 2017 (Gazette Extraordinary No. 2005/12).
                            <a className="mt-3 block text-bfsu-gold-text underline underline-offset-4"
                                href="https://uom.lk/sites/default/files/styles/mt_slideshow/public/Faculty/Business/slideshow/batch17.jpg?itok=A0fxleyd">
                                See the Faculty’s photograph of the first intake
                            </a>
                        </p>
                    </div>
                    <div className="lg:col-span-7">
                        {anniversary.celebrationDateIso && !anniversary.celebrationIsHypothetical ? (
                            <AnniversaryCountdown variant="surface" />
                        ) : (
                            <div className="border-y border-bfsu-line py-6">
                                <p className="text-sm font-semibold text-bfsu-gold-text">
                                    {anniversary.status}
                                </p>
                                <p className="mt-2 max-w-xl text-base leading-relaxed text-bfsu-muted">
                                    {anniversary.celebrationNotice}
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </PageHeader>

            <section aria-labelledby="timeline" className="pb-16 sm:pb-24">
                <Container>
                    <Reveal className="mb-10"><Typography variant="h2" id="timeline">From 1998 to the tenth anniversary</Typography></Reveal>
                    <ol className="chronology relative border-l border-bfsu-line-strong pl-6 sm:pl-10">
                        {timeline.map((t) => (
                            <Reveal as="li" key={t.date + t.title} className="relative pb-10 last:pb-0">
                                <span aria-hidden="true" className={`absolute -left-[1.85rem] top-2 h-3 w-3 rounded-full border-2 border-bfsu-gold sm:-left-[2.85rem] ${t.future ? 'bg-bfsu-bg' : 'bg-bfsu-gold'}`} />
                                <p className="text-xs font-semibold text-bfsu-gold-text">{t.label}</p>
                                <h3 className="mt-1 text-xl font-semibold text-bfsu-ink sm:text-2xl">{t.title}</h3>
                                <p className="mt-1 max-w-2xl text-bfsu-muted">{t.text}</p>
                                {t.to && <Link to={t.to} className="link-underline mt-2 inline-block text-xs font-semibold text-bfsu-gold-text">Read more</Link>}
                                {t.source && <a href={t.source} target="_blank" rel="noopener noreferrer" className="link-underline mt-2 inline-block text-xs font-semibold text-bfsu-gold-text">Source<span className="sr-only"> (opens in a new tab)</span></a>}
                            </Reveal>
                        ))}
                    </ol>
                </Container>
            </section>

            <section className="border-t border-bfsu-line py-16 sm:py-24">
                <Container>
                    <Reveal className="mb-8"><Typography variant="h2">Four Deans in ten years</Typography></Reveal>
                    <ol className="border-t border-bfsu-line">
                        {faculty.deansHistory.map((d) => (
                            <li key={d.order} className="grid gap-1 border-b border-bfsu-line py-5 sm:grid-cols-[4rem_1fr_16rem] sm:items-baseline">
                                <span className="text-3xl font-extralight text-bfsu-gold-text">{d.order}</span>
                                <span className="text-lg font-semibold text-bfsu-ink">{d.name}{d.notes === 'Founding Dean' && <span className="ml-2 text-sm font-normal text-bfsu-muted">Founding Dean</span>}{d.notes === 'Current Dean' && <span className="ml-2 text-sm font-normal text-bfsu-muted">Current Dean</span>}</span>
                                <span className="text-sm text-bfsu-muted">{d.tenure}</span>
                            </li>
                        ))}
                    </ol>
                    <p className="mt-4 text-xs text-bfsu-muted">The exact months of the second Dean's term (2020–2023) are being confirmed against Council records.</p>
                    <div className="mt-8"><Button href={siteConfig.social.facebook.url} arrow>Follow for anniversary announcements</Button></div>
                </Container>
            </section>
        </>
    );
};
