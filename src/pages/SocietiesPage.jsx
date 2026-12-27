import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail } from 'lucide-react';
import { getEvents, getNews } from '../utils/content';
import { Container } from '../components/ui/Container';
import { Reveal } from '../components/ui/Reveal';
import { Typography } from '../components/ui/Typography';
import { OrgMark } from '../components/ui/OrgMark';
import { Snow } from '../components/Snow';
import { FloatingSocietyLogos } from '../components/FloatingSocietyLogos';
import { FacebookIcon, LinkedInIcon } from '../components/ui/SocialIcons';
import { departmentalSocieties, academicUnits, partnerClubs } from '../data/societiesData';
import { usePageMeta } from '../utils/usePageMeta';

const ext = 'link-underline inline-flex items-center gap-1.5 font-semibold text-bfsu-ink hover:text-bfsu-gold-text';
const LABELS = { facebook: 'Facebook', linkedin: 'LinkedIn', instagram: 'Instagram', youtube: 'YouTube', finnovateYoutube: 'Finnovate on YouTube', cbaForumFacebook: 'CBA Forum on Facebook', cbaForumLinkedin: 'CBA Forum on LinkedIn' };

export const Links = ({ org }) => {
    const socials = Object.entries(org.socials || {}).filter(([, u]) => u);
    const items = [
        ...(org.website ? [['Website', org.website]] : []),
        ...(org.conferenceSite ? [['Conference site', org.conferenceSite]] : []),
        ...socials.map(([k, u]) => [LABELS[k] || k, u]),
    ];
    if (!items.length && !org.contactEmail) return <p className="text-sm text-bfsu-muted">Official links will be added once the society confirms them.</p>;
    return (
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {items.map(([label, u]) => (
                <li key={u}><a href={u} target="_blank" rel="noopener noreferrer" className={ext}>
                    {label === 'Facebook' || label.endsWith('on Facebook') ? <FacebookIcon size={14} /> : label === 'LinkedIn' || label.endsWith('on LinkedIn') ? <LinkedInIcon size={14} /> : null}
                    {label}<ArrowUpRight size={13} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a></li>
            ))}
            {org.contactEmail && <li><a href={`mailto:${org.contactEmail}`} className={ext}><Mail size={14} aria-hidden="true" />{org.contactEmail}</a></li>}
        </ul>
    );
};

const OrgEntry = ({ org }) => {
    const events = getEvents().filter(item => item.society === org.shortName);
    const profile = departmentalSocieties.some(s => s.id === org.id);
    const Identity = profile ? Link : 'div';
    const hasEvents = events.length > 0;
    const hasNews = getNews().some(item => item.society === org.shortName);
    const advisor = org.seniorAdvisor && !org.seniorAdvisor.needsConfirmation ? org.seniorAdvisor : null;
    return (
        <Reveal as="article" id={org.id} className="scroll-mt-24 border-t border-bfsu-line py-10 sm:py-12">
            <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
                <Identity to={profile ? '/societies/' + org.id : undefined}
                    className={profile ? 'society-entry block lg:col-span-5' : 'lg:col-span-5'}>
                    <OrgMark name={org.name} short={org.shortName} logo={org.logo} size="lg" className="mb-5" />
                    <h2 className="text-2xl font-bold text-bfsu-ink sm:text-3xl">{org.name}</h2>
                    <p className="mt-1 text-sm font-semibold text-bfsu-gold-text">{org.shortName}, {org.type}</p>
                    <p className="mt-2 text-sm text-bfsu-muted">{org.department}</p>
                    {profile && <span className={`${ext} mt-5`}>{org.shortName} leadership and activities</span>}
                    {org.inaugurated && <p className="mt-1 text-sm text-bfsu-muted">Inaugurated {org.inaugurated}</p>}
                    {org.legalBasis && <p className="mt-3 text-xs leading-relaxed text-bfsu-muted">{org.legalBasis}</p>}
                </Identity>
                <div className="space-y-7 lg:col-span-7">
                    <div>
                        <h3 className="mb-3 text-xs font-semibold text-bfsu-muted">Flagship initiatives</h3>
                        <ul className="space-y-2">{org.flagshipInitiatives.map((f) => <li key={f} className="flex gap-3 text-bfsu-ink"><span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-bfsu-gold" />{f}</li>)}</ul>
                    </div>
                    <div className="flex flex-wrap gap-5 text-sm">
                        {hasEvents && <Link className={ext} to={`/events?society=${org.shortName}`}>{org.shortName} events</Link>}
                        {hasNews && <Link className={ext} to={`/news?society=${org.shortName}`}>{org.shortName} news</Link>}
                    </div>
                    {advisor && <p className="text-sm text-bfsu-muted"><span className="font-semibold text-bfsu-ink">Senior Advisor:</span> {advisor.name}{advisor.email && <>, <a className={ext} href={`mailto:${advisor.email}`}>{advisor.email}</a></>}</p>}
                    <div>
                        <h3 className="mb-3 text-xs font-semibold text-bfsu-muted">Official links</h3>
                        <Links org={org} />
                    </div>
                </div>
            </div>
        </Reveal>
    );
};

export const SocietiesPage = () => {
    usePageMeta({
        title: 'Departmental societies',
        description: 'SOBA, the Finance Students’ Society (FSS) and the BPM Students’ Society (BPMSS): the three departmental student societies of the Faculty of Business, University of Moratuwa.',
    });
    return (
        <>
            <header className="page-title societies-hero">
                <Snow />
                <Container>
                    <div className="societies-hero-head animate-rise">
                        <Typography variant="h1">Departmental societies</Typography>
                        <div className="societies-hero-lead">
                            <Typography variant="lead">
                                Three departmental societies represent Business Analytics, Financial Services Management and Business Process Management across the Faculty.
                            </Typography>
                            <p className="mt-3 text-sm text-bfsu-muted">
                                Looking for the statutory Students’ Union?{' '}
                                <Link to="/about" className="link-underline font-semibold text-bfsu-gold-text">
                                    Visit Our Union
                                </Link>
                            </p>
                        </div>
                    </div>
                    <FloatingSocietyLogos />
                </Container>
            </header>

            <section className="pb-8">
                <Container>
                    {departmentalSocieties.map((o) => <OrgEntry key={o.id} org={o} />)}
                    {academicUnits.map((u) => <OrgEntry key={u.id} org={{ ...u, logo: null, department: 'Faculty-wide', flagshipInitiatives: u.flagshipInitiatives }} />)}
                </Container>
            </section>

            <section className="border-t border-bfsu-line py-14 sm:py-20">
                <Container>
                    <Reveal className="mb-10 max-w-2xl">
                        <Typography variant="h2">University clubs that welcome business students</Typography>
                        <Typography variant="p" className="mt-4">These clubs belong to the wider University of Moratuwa, not to the Faculty of Business.</Typography>
                    </Reveal>
                    <ul className="grid gap-x-12 md:grid-cols-2">
                        {partnerClubs.map((c) => (
                            <li key={c.name} className="border-t border-bfsu-line py-5">
                                <p className="font-semibold text-bfsu-ink">{c.name}</p>
                                <p className="text-xs font-semibold text-bfsu-gold-text">{c.pillar}</p>
                                <p className="mt-1 text-sm text-bfsu-muted">{c.relevance}</p>
                            </li>
                        ))}
                    </ul>
                </Container>
            </section>
        </>
    );
};
