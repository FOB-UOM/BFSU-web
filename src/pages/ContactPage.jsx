import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { PageHeader } from '../components/ui/PageHeader';
import { Reveal } from '../components/ui/Reveal';
import { Button } from '../components/ui/Button';
import { CopyEmail } from '../components/ui/CopyEmail';
import { FacebookIcon, LinkedInIcon } from '../components/ui/SocialIcons';
import { siteConfig } from '../data/siteConfig';
import { societies } from '../data/societiesData';
import { usePageMeta } from '../utils/usePageMeta';

const ext = 'link-underline inline-flex items-center gap-2 font-semibold text-bfsu-ink hover:text-bfsu-gold-text';

export const ContactPage = () => {
    usePageMeta({ title: 'Contact', description: 'Email the Business Faculty Students’ Union, follow our official pages, or reach the Dean’s Office and society contacts.' });
    const { contact, social } = siteConfig;
    const socEmails = societies.filter((s) => s.contactEmail && s.id !== 'bfsu');
    return (
        <>
            <PageHeader eyebrow="Get in touch" title={<>Contact <span className="text-bfsu-gold-text">the union</span></>} lead="Write to us directly. We read every message, and replies come from the union mailbox." />
            <section className="pb-12 sm:pb-16">
                <Container>
                    <Reveal className="rounded-3xl border border-bfsu-line-strong bg-bfsu-surface p-6 shadow-soft sm:p-10">
                        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-bfsu-gold-text">Email the union</p>
                        <CopyEmail email={contact.email} />
                        <p className="mt-5 max-w-xl text-sm text-bfsu-muted">For events, collaboration, sponsorship, media, feedback or website issues. Please include your name, batch and a clear subject line.</p>
                    </Reveal>
                </Container>
            </section>

            <section className="pb-20 sm:pb-28">
                <Container>
                    <div className="grid gap-x-14 gap-y-12 md:grid-cols-2">
                        <Reveal>
                            <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-bfsu-gold-text">Official channels</h2>
                            <ul className="border-t border-bfsu-line">
                                {[[social.facebook, FacebookIcon], [social.linkedin, LinkedInIcon], [social.facultyFacebook, FacebookIcon]].map(([s, Icon]) => (
                                    <li key={s.url} className="border-b border-bfsu-line py-4"><a href={s.url} target="_blank" rel="noopener noreferrer" className={ext}><Icon size={18} />{s.label}<ArrowUpRight size={14} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a></li>
                                ))}
                            </ul>
                            <h2 className="mb-4 mt-10 text-xs font-semibold uppercase tracking-[0.22em] text-bfsu-gold-text">Feedback & complaints</h2>
                            <p className="mb-4 text-bfsu-muted">Prefer to write it down? The feedback form goes straight to the union.</p>
                            <Button href={contact.feedbackFormUrl} variant="secondary" arrow>Open the feedback form</Button>
                        </Reveal>

                        <Reveal delay={90}>
                            <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-bfsu-gold-text">Faculty & society contacts</h2>
                            <ul className="border-t border-bfsu-line">
                                <li className="border-b border-bfsu-line py-4">
                                    <p className="font-semibold text-bfsu-ink">{contact.faculty.name}</p>
                                    <p className="mt-1"><a className={ext} href={`mailto:${contact.faculty.email}`}>{contact.faculty.email}</a></p>
                                    <p className="mt-1"><a className={ext} href={contact.faculty.phoneHref}><Phone size={14} aria-hidden="true" />{contact.faculty.phone}</a></p>
                                    <p className="mt-2 flex gap-2 text-sm text-bfsu-muted"><MapPin size={15} aria-hidden="true" className="mt-0.5 shrink-0 text-bfsu-gold-text" />{contact.faculty.address}</p>
                                </li>
                                {socEmails.map((s) => (
                                    <li key={s.id} className="border-b border-bfsu-line py-4"><p className="font-semibold text-bfsu-ink">{s.name} ({s.shortName})</p><a className={ext} href={`mailto:${s.contactEmail}`}>{s.contactEmail}</a></li>
                                ))}
                            </ul>
                            <p className="mt-4 text-xs text-bfsu-muted">Society mailboxes are run by the societies themselves. For academic matters see <Link className="link-underline font-semibold text-bfsu-gold-text" to="/resources">Student resources</Link>.</p>
                        </Reveal>
                    </div>
                </Container>
            </section>
        </>
    );
};
