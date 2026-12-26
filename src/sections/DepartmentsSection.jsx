import React from 'react';
import { Link } from 'react-router-dom';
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
                    <Reveal as="li" key={d.slug} delay={i * 70} className="border-b border-bfsu-line py-7 sm:flex sm:items-center sm:gap-4 sm:py-9">
                        <Link to={`/academics/${d.slug}`} className="group grid flex-1 items-center gap-y-3 sm:grid-cols-[7.5rem_minmax(0,1fr)] sm:gap-x-5 lg:gap-x-10">
                            <span className="whitespace-nowrap text-4xl font-extralight tracking-tight text-bfsu-gold-text lg:text-5xl" aria-hidden="true">{d.specialization.code}</span>
                            <span>
                                <span className="block text-xl font-semibold text-bfsu-ink group-hover:text-bfsu-gold-text sm:text-2xl">{d.specialization.name}</span>
                                <span className="mt-1 block text-sm text-bfsu-muted">{d.name}</span>
                                <span className="mt-3 block text-sm text-bfsu-muted">{d.specialization.focusAreas.slice(0, 2).join(', ')}</span>
                            </span>
                        </Link>
                        <Link className="link-underline mt-4 inline-flex py-2 text-sm font-semibold text-bfsu-gold-text sm:mt-0" to={'/societies/' + d.society}>
                            Meet {d.society.toUpperCase()}
                        </Link>
                    </Reveal>
                ))}
            </ol>
        </Container>
    </section>
);
