import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Container } from '../components/ui/Container';
import { OrgMark } from '../components/ui/OrgMark';
import { Leadership } from '../components/Leadership';
import { Aftermovie } from '../components/Aftermovie';
import { societies } from '../data/societiesData';
import { leadership } from '../data/leadership';
import { committeeData } from '../data/committeeData';
import { usePageMeta } from '../utils/usePageMeta';
import { getEvents } from '../utils/content';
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

function Profile({ org }) {
    usePageMeta({ title: org.name, description: org.description });
    const events = getEvents().filter(event => event.society === org.shortName);
    const records = org.id === 'bfsu' ? union : leadership[org.id];
    return <>
        <PageHeader title={org.name} lead={org.description}
            media={<OrgMark name={org.name} short={org.shortName} logo={org.logo} size="lg" className="mt-7 min-[950px]:mx-auto min-[950px]:mt-0" />}>
            {(org.website || org.contactEmail || Object.values(org.socials).some(Boolean)) &&
                <div className="mt-6"><Links org={org} /></div>}
        </PageHeader>
        <Container className="pb-24">
            {records?.length > 0 && <Leadership records={records} />}
            {events.length > 0 && <section className="py-14" aria-labelledby="activity-title">
                <h2 id="activity-title" className="type-h2 mb-7">{org.shortName} activities</h2>
                {events.map(event => <div className="flex flex-wrap items-center justify-between gap-4 border-t border-bfsu-line py-5" key={event.slug}>
                    <Link className="inline-flex items-center gap-4 text-lg hover:text-bfsu-gold-text" to={'/events/' + event.slug}>
                        {event.title} <ArrowRight size={18} className="shrink-0" aria-hidden />
                    </Link>
                    <Aftermovie event={event} />
                </div>)}
            </section>}
            <Link className="inline-flex items-center gap-3 text-bfsu-gold-text" to={'/societies#' + org.id}>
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
