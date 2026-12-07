import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Container } from '../components/ui/Container';
import { Button } from '../components/ui/Button';
import { Reveal } from '../components/ui/Reveal';
import { SectionHead } from '../components/ui/SectionHead';
import careerData from '../data/careerOpportunities.json';
import { splitListings, urgencyLabel } from '../utils/careers';
import { formatDate } from '../utils/format';

/** Home teaser: the three listings that close first. Uses the same auto-expiry as /careers. */
export const CareersSection = () => {
    const [now, setNow] = useState(() => new Date());
    useEffect(() => { const t = setInterval(() => setNow(new Date()), 5 * 60 * 1000); return () => clearInterval(t); }, []);
    const { visible } = useMemo(() => splitListings([...careerData.fixedDeadlineOpportunities, ...careerData.rollingOpportunities], now), [now]);
    const top = visible.filter((v) => v.closingDate).slice(0, 3);

    return (
        <section aria-labelledby="careers-heading" className="py-16 sm:py-24">
            <Container>
                <SectionHead id="careers-heading" eyebrow="Career Hub" title="Openings for BA, BPM and FSM students" lead={`${visible.length} open listing${visible.length === 1 ? '' : 's'} right now. Closed vacancies disappear automatically.`} to="/careers" linkLabel="All opportunities" />
                {top.length > 0 ? (
                    <ul className="border-t border-bfsu-line">
                        {top.map((o, i) => (
                            <Reveal as="li" key={o.id} delay={i * 60} className="grid gap-2 border-b border-bfsu-line py-5 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-8">
                                <div>
                                    <p className="font-semibold text-bfsu-ink">{o.title}</p>
                                    <p className="text-sm text-bfsu-muted">{o.employer} · {o.type} · {(o.tracks || []).join(' / ')}</p>
                                </div>
                                <p className="text-sm font-semibold text-bfsu-gold-text">{urgencyLabel(o.status)} <span className="font-normal text-bfsu-muted">· {formatDate(o.closingDate)}</span></p>
                            </Reveal>
                        ))}
                    </ul>
                ) : (
                    <div className="rounded-2xl border border-dashed border-bfsu-line-strong p-8">
                        <p className="font-medium text-bfsu-ink">No dated openings are listed right now.</p>
                        <p className="mt-2 text-sm text-bfsu-muted">Permanent employer career portals and the Career Guidance Unit are always available.</p>
                        <div className="mt-5"><Button to="/careers" variant="secondary">Open the Career Hub</Button></div>
                    </div>
                )}
                <p className="mt-6 text-xs text-bfsu-muted">Always confirm the closing date on the employer's page before applying. Last full check: {formatDate(careerData.lastVerifiedDate)}.</p>
            </Container>
        </section>
    );
};
