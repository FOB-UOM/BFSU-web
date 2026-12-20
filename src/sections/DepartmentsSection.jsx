import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { Reveal } from '../components/ui/Reveal';
import { SectionHead } from '../components/ui/SectionHead';
import { departments } from '../data/departmentsData';

/** Three departments as a ledger of large rows (not cards): code, programme, society, link. */
export const DepartmentsSection = () => (
    <section aria-labelledby="dept-heading" className="py-16 sm:py-24">
        <Container>
            <SectionHead id="dept-heading" title="Departments" lead="Students share a common foundation, then specialise in Business Analytics, Business Process Management or Financial Services Management." to="/academics" linkLabel="All academics" />
            <ol className="border-t border-bfsu-line">
                {departments.map((d, i) => (
                    <Reveal as="li" key={d.slug} delay={i * 70} className="border-b border-bfsu-line">
                        <Link to={`/academics/${d.slug}`} className="group grid items-center gap-x-8 gap-y-3 py-8 sm:grid-cols-[7.5rem_minmax(0,1fr)_auto] sm:gap-x-5 lg:gap-x-10 sm:py-10">
                            <span className="whitespace-nowrap text-4xl font-extralight tracking-tight text-bfsu-gold-text lg:text-5xl" aria-hidden="true">{d.specialization.code}</span>
                            <span>
                                <span className="block text-xl font-semibold text-bfsu-ink sm:text-2xl">{d.specialization.name}</span>
                                <span className="mt-1 block text-sm text-bfsu-muted">{d.name} <span className="block">Student society: {d.society.toUpperCase()}</span></span>
                                <span className="mt-3 block text-sm text-bfsu-muted">{d.specialization.focusAreas.slice(0, 2).join(', ')}</span>
                            </span>
                            <span className="inline-flex items-center gap-2 text-xs font-semibold text-bfsu-gold-text">
                                Explore <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1.5" />
                            </span>
                        </Link>
                    </Reveal>
                ))}
            </ol>
        </Container>
    </section>
);
