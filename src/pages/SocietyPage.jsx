import { Link, useParams } from 'react-router-dom';
import { useState } from 'react';
import { ArrowLeft, ChevronDown } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Container } from '../components/ui/Container';
import { OrgMark } from '../components/ui/OrgMark';
import { Leadership } from '../components/Leadership';
import { Recordings } from '../components/Recordings';
import { societies } from '../data/societiesData';
import { leadership } from '../data/leadership';
import { committeeData } from '../data/committeeData';
import { usePageMeta } from '../utils/usePageMeta';
import { getEvents, getNews } from '../utils/content';
import { Links } from './SocietiesPage';
import { NotFoundPage } from './NotFoundPage';

const { current, archive } = committeeData;
const union = [{
    label: 'Announced ' + current.announced,
    source: current.announcement,
    sourceLabel: 'Union announcement',
    members: current.members.map(person => ({
        name: person.english || person.name,
        lang: person.english ? 'en' : 'si',
        role: person.role,
        portrait: '/committee/' + person.portrait + '.webp',
    })),
    posters: [
        { src: current.poster, thumb: current.thumbnail, alt: current.alt, caption: 'Committee poster' },
        ...archive.map(item => ({ src: item.poster, alt: item.alt, caption: item.label })),
    ],
}];

function Channels({ org }) {
    const [expanded, setExpanded] = useState(false);
    return <div className="society-channels">
        <button type="button" aria-expanded={expanded} aria-controls="official-links"
            onClick={() => setExpanded(!expanded)}>
            Official links <ChevronDown size={16} aria-hidden />
        </button>
        <div id="official-links"><Links org={org} /></div>
    </div>;
}

function SocietySwitcher({ currentId }) {
    return (
        <nav aria-label="Switch society" className="society-switcher">
            {societies.map(item => (
                <Link
                    key={item.id}
                    to={'/societies/' + item.id}
                    aria-current={item.id === currentId ? 'page' : undefined}
                    className={item.id === currentId ? 'is-current' : undefined}
                >
                    {item.shortName}
                </Link>
            ))}
        </nav>
    );
}

function Profile({ org }) {
    usePageMeta({ title: org.name, description: org.description });
    const events = getEvents().filter(event => event.society === org.shortName);
    const news = getNews().filter(item => item.society === org.shortName);
    const terms = org.id === 'bfsu' ? union : leadership[org.id];
    const review = import.meta.env.MODE === 'review' && window.__leadershipReview?.[org.id];
    const records = review ? terms.map(term => ({
        ...term,
        members: term.members.map(member => ({
            ...member,
            portrait: review[term.label]?.portraits?.[member.name] || member.portrait,
        })),
        posters: review[term.label]?.posters || term.posters,
    })) : terms;
    return <>
        <PageHeader mediaFirst className="society-intro" title={org.name} lead={org.description}
            media={<Link className="society-entry" to={'/societies/' + org.id + '#leadership'} aria-label={'Meet the ' + org.shortName + ' committee'}>
                <OrgMark name={org.name} short={org.shortName} logo={org.logo} size="lg" />
            </Link>}>
            {(org.website || org.contactEmail || Object.values(org.socials).some(Boolean)) &&
                <Channels key={org.id} org={org} />}
        </PageHeader>
        <Container className="pb-24">
            {records?.length > 0 && (
                <Leadership
                    records={records}
                    review={Boolean(review)}
                    switcher={<SocietySwitcher currentId={org.id} />}
                />
            )}
            <section className="society-spread">
                <h2 className="type-h2">Signature <em>initiatives</em></h2>
                <ul>{org.flagshipInitiatives.map(name => <li key={name}>{name}</li>)}</ul>
            </section>
            {[['events', events, 'Event coverage'], ['news', news, 'Recent news']].map(([path, items, title]) =>
                items.length > 0 && <section key={path} className="society-spread">
                    <h2 className="type-h2">{title}</h2>
                    <ul>{items.map(item => <li key={item.slug}>
                        <Link className="link-underline" to={'/' + path + '/' + item.slug}>{item.title}</Link>
                    </li>)}</ul>
                </section>
            )}
            <Recordings events={events} showTitles />
            <Link className="mt-10 inline-flex items-center gap-3 text-bfsu-gold-text" to={'/societies#' + org.id}>
                <ArrowLeft size={18} aria-hidden /> All societies
            </Link>
        </Container>
    </>;
}

export function SocietyPage() {
    const { id } = useParams();
    const org = societies.find(item => item.id === id);
    return org ? <Profile org={org} /> : <NotFoundPage what="society" backTo="/societies" backLabel="All societies" />;
}
