import { ArrowUpRight } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Container } from '../components/ui/Container';
import { Reveal } from '../components/ui/Reveal';
import { Button } from '../components/ui/Button';
import { resources } from '../data/resourcesData';
import { usePageMeta } from '../utils/usePageMeta';

export const SupportPage = () => {
    usePageMeta({ title: 'Student support', description: 'Find the Union, university welfare services, counselling, funding, accommodation and travel forms.' });
    return (
        <>
            <PageHeader title="Student support" lead="Need help raising a concern with the Faculty? Contact your Union. For an application, a hostel place or an appointment, start with the University services below.">
                <div className="mt-7 flex flex-wrap gap-3">
                    <Button to="/contact" arrow>Contact the Union</Button>
                    <Button to="/resources" variant="secondary">Academic resources</Button>
                </div>
            </PageHeader>
            <Container className="pb-24">
                <h2 className="mb-6 type-h3">Services and forms</h2>
                <div className="grid gap-x-12 md:grid-cols-2">
                    {resources.filter(r => r.group === 'support').map(({ name, url, note }) => (
                        <Reveal key={url} className="border-t border-bfsu-line">
                            <a href={url} target="_blank" rel="noopener noreferrer" className="group flex items-start justify-between gap-4 py-7">
                                <div>
                                    <h3 className="text-2xl font-semibold group-hover:text-bfsu-gold-text">{name}</h3>
                                    <p className="mt-2 leading-relaxed text-bfsu-muted">{note}</p>
                                </div>
                                <ArrowUpRight size={20} aria-hidden="true" className="mt-1 shrink-0 text-bfsu-gold-text" />
                                <span className="sr-only">Opens in a new tab</span>
                            </a>
                        </Reveal>
                    ))}
                </div>
            </Container>
        </>
    );
};
