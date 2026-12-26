import React from 'react';
import { Link } from 'react-router-dom';
import { Container } from '../components/ui/Container';
import { Reveal } from '../components/ui/Reveal';
import { SectionHead } from '../components/ui/SectionHead';
import { OrgMark } from '../components/ui/OrgMark';
import { departmentalSocieties } from '../data/societiesData';

export const SocietiesSection = () => (
    <section aria-labelledby="soc-heading" className="border-y border-bfsu-line py-14 sm:py-20">
        <Container>
            <SectionHead
                id="soc-heading"
                title="Departmental societies"
                lead="Each department has its own student society. Explore what SOBA, FSS and BPMSS organise and how to get involved."
                to="/societies"
                linkLabel="Explore departmental societies"
            />
            <div className="grid gap-x-8 gap-y-2 md:grid-cols-3">
                {departmentalSocieties.map((s, i) => (
                    <Reveal key={s.id} delay={i * 70}>
                        <Link to={`/societies/${s.id}`} className="society-entry group flex flex-col items-start gap-4 border-t border-bfsu-line py-6">
                            <OrgMark name={s.name} short={s.shortName} logo={s.logo} />
                            <span className="min-w-0">
                                <span className="block text-lg font-semibold text-bfsu-ink transition-colors group-hover:text-bfsu-gold-text">
                                    {s.name} <span className="font-normal text-bfsu-muted">({s.shortName})</span>
                                </span>
                                <span className="mt-1 block text-sm text-bfsu-gold-text">{s.department}</span>
                                <span className="mt-2 block text-sm leading-relaxed text-bfsu-muted">
                                    {s.flagshipInitiatives.slice(0, 2).map((f) => f.split(' (')[0]).join(', ')}
                                </span>
                            </span>
                        </Link>
                    </Reveal>
                ))}
            </div>
        </Container>
    </section>
);
