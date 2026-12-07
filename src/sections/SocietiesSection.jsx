import React from 'react';
import { Link } from 'react-router-dom';
import { Container } from '../components/ui/Container';
import { Reveal } from '../components/ui/Reveal';
import { SectionHead } from '../components/ui/SectionHead';
import { OrgMark } from '../components/ui/OrgMark';
import { societies } from '../data/societiesData';

export const SocietiesSection = () => (
    <section aria-labelledby="soc-heading" className="border-y border-bfsu-line bg-bfsu-subtle/50 py-16 sm:py-24">
        <Container>
            <SectionHead id="soc-heading" eyebrow="Student life" title="The societies behind the Faculty" lead="The union looks after every student; each department's society runs its own flagship events." to="/societies" linkLabel="Meet the societies" />
            <div className="grid gap-x-10 gap-y-2 md:grid-cols-2">
                {societies.map((s, i) => (
                    <Reveal key={s.id} delay={(i % 2) * 70}>
                        <Link to={`/societies#${s.id}`} className="group flex items-start gap-5 border-b border-bfsu-line py-6">
                            <OrgMark name={s.name} short={s.shortName} logo={s.logo} />
                            <span className="min-w-0">
                                <span className="block text-lg font-semibold text-bfsu-ink group-hover:text-bfsu-gold-text">{s.name} <span className="font-normal text-bfsu-muted">({s.shortName})</span></span>
                                <span className="mt-1 block text-sm text-bfsu-muted">{s.department}</span>
                                <span className="mt-2 block text-sm text-bfsu-muted">{s.flagshipInitiatives.slice(0, 2).map((f) => f.split(' (')[0]).join(' · ')}</span>
                            </span>
                        </Link>
                    </Reveal>
                ))}
            </div>
        </Container>
    </section>
);
