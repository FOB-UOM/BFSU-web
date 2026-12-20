import { PhotoViewer } from '../components/PhotoViewer';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { PageHeader } from '../components/ui/PageHeader';
import { Reveal } from '../components/ui/Reveal';
import { ArchiveImage } from '../components/ArchiveImage';
import { albums, photos } from '../data/galleryData';
import { getEventBySlug, getNewsBySlug } from '../utils/content';
import { langOf } from '../utils/format';
import { usePageMeta } from '../utils/usePageMeta';

export const GalleryPage = () => {
    usePageMeta({ title: 'Gallery', description: 'Photographs, award artwork and original albums from Business students at Moratuwa.' });
    const events = ['batch-26-inauguration-2026', 'hanthana-trip-batch-24'].map(getEventBySlug).filter(event => event?.cover && photos[event.cover]);
    const awards = getNewsBySlug('colours-award-winners-2025');
    return (
        <>
            <PageHeader title="Gallery" lead="Explore batch photographs, student achievements and albums from campus events." />
            <Container className="pb-24">
                <PhotoViewer images={events.map(e=>e.cover)} title="Batch photographs">
                    {open => <section aria-label="Batch photographs" className="gallery-spread">
                        {events.map(({ slug, title, cover },i) => (
                            <Reveal key={slug} as="figure">
                                <button type="button" className="zoom" onClick={() => open(i)}>
                                    <ArchiveImage src={cover} sizes="(min-width: 768px) 50vw, 100vw" />
                                </button>
                                <figcaption>
                                    <h2 lang={langOf(title)}><Link to={`/events/${slug}`}>{title} <ArrowUpRight aria-hidden="true" size={22} /></Link></h2>
                                    <p>{photos[cover].credit}</p>
                                </figcaption>
                            </Reveal>
                        ))}
                    </section>}
                </PhotoViewer>
                <Reveal className="mt-16 border-t border-bfsu-line pt-10">
                    <h2 className="text-3xl font-bold">Original albums and event photos</h2>
                    <p className="mb-6 mt-3 text-bfsu-muted">Open the original collections and event reports on their publishers’ sites. Facebook may ask you to sign in.</p>
                    <ul className="grid gap-x-10 md:grid-cols-2">
                        {albums.map(({ title, credit, url }) => (
                            <li key={url} className="border-b border-bfsu-line">
                                <a href={url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-4 py-5 hover:text-bfsu-gold-text">
                                    <span><strong lang={langOf(title)}>{title}</strong><span className="mt-1 block text-sm text-bfsu-muted">{credit}</span></span>
                                    <ArrowUpRight aria-hidden="true" className="shrink-0 text-bfsu-gold-text" size={18} />
                                </a>
                            </li>
                        ))}
                    </ul>
                </Reveal>
                {awards?.gallery?.length > 0 && (
                    <Reveal className="mt-16">
                        <h2 className="mb-6 text-2xl font-bold"><Link to={`/news/${awards.slug}`} className="link-underline">Colours Awards 2025, BFSU artwork</Link></h2>
                        <PhotoViewer images={awards.gallery} title={awards.title}>
                            {open => <div className="grid gap-5 sm:grid-cols-3">
                                {awards.gallery.map((src,i) => <button className="zoom" key={src} type="button" onClick={() => open(i)}>
                                    <ArchiveImage src={src} sizes="(min-width: 640px) 360px, 100vw" />
                                </button>)}
                            </div>}
                        </PhotoViewer>
                    </Reveal>
                )}
            </Container>
        </>
    );
};
