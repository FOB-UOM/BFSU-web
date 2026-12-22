import { Snow } from '../components/Snow';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Representatives } from '../components/Representatives';
import { getEventBySlug } from '../utils/content';
import { ArchiveImage } from '../components/ArchiveImage';
import { Container } from '../components/ui/Container';
import { Typography } from '../components/ui/Typography';
import { Reveal } from '../components/ui/Reveal';
import { Button } from '../components/ui/Button';
import { PhotoViewer } from '../components/PhotoViewer';
import { siteConfig } from '../data/siteConfig';
import { committeeData } from '../data/committeeData';
import { usePageMeta } from '../utils/usePageMeta';

const Poster = ({ item, compact = false }) => (
    <PhotoViewer images={[item.poster]} title={item.label}>
        {open => (
            <button type="button" className={compact ? 'zoom poster-link' : 'zoom max-w-md'}
                aria-haspopup="dialog" onClick={() => open(0)}>
                <img src={item.poster} srcSet={item.thumbnail} alt={compact ? '' : item.alt}
                    width={item.width} height={item.height} loading="lazy" />
                {compact ? <span>View original poster <ArrowUpRight size={17} aria-hidden /></span>
                    : <span className="block py-3 text-sm">Enlarge poster</span>}
            </button>
        )}
    </PhotoViewer>
);

export const AboutUs = () => {
    usePageMeta({ title: 'Our Union', description: 'Meet the elected representatives of the Business Faculty Students’ Union at the University of Moratuwa.' });
    const { show, current, archive, seniorAdvisor } = committeeData;

    return (
        <>
            <section className="page-title">
            <Snow />
                <Container>
                    <Typography variant="h1" className="animate-rise">Our Union</Typography>
                    <Reveal className="union-story">
                        <div>
                            <Typography variant="lead">{siteConfig.union.description}</Typography>
                            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3">
                                {show && <Button to="/about#committee" arrow>Meet the committee</Button>}
                                <Button to="/about#role" variant="ghost" arrow>What we do</Button>
                                <Button to="/contact" variant="ghost" arrow>Contact the Union</Button>
                            </div>
                        </div>
                        <div>
                            <h2 className="type-h3">How the Union began</h2>
                            <p>The Faculty of Business was established on 8 February 2017. BFSU dates the formation of the first Union to{' '}
                                <a href="https://www.facebook.com/media/set/?set=a.203614786986997&type=3">12 June 2018</a> in its founding album.</p>
                            <p>The <a href="https://uom.lk/students-unions">University Students’ Union</a> brings together representatives from across the faculties.</p>
                        </div>
                    </Reveal>
                </Container>
            </section>
            {show && (
                <section id="committee" aria-labelledby="committee-heading">
                    <Container>
                        <div className="committee-title">
                            <h2 id="committee-heading" className="type-h2">Your Representatives</h2>
                            <div className="announcement">
                                <p>Announced {current.announced}</p>
                                {current.poster && <Poster item={current} compact />}
                            </div>
                        </div>
                        <Representatives members={current.members} />
                        {seniorAdvisor && <p>{seniorAdvisor.role} <a href={`mailto:${seniorAdvisor.email}`}>{seniorAdvisor.name}</a></p>}
                        <div className="references committee-sources">
                            <a href={current.artwork}>Poster on Facebook</a>
                            <a href={current.announcement}>Facebook announcement</a>
                            <a href={current.linkedin}>LinkedIn announcement</a>
                        </div>
                        {archive.length > 0 && (
                            <details className="committee-archive">
                                <summary>Archive of previous committees</summary>
                                <a href={current.outgoing}>BFSU’s thanks to the outgoing committee</a>
                                {archive.map(item => (
                                    <div key={item.poster}>
                                        <h3>{item.label}</h3>
                                        <Poster item={item} />
                                    </div>
                                ))}
                            </details>
                        )}
                    </Container>
                </section>
            )}
            <section id="role" className="union-role" aria-labelledby="role-title">
                <Container>
                    <Reveal>
                        <h2 id="role-title" className="type-h2">The Role of the Students’ Union</h2>
                    </Reveal>
                    <div className="role-grid">
                        <figure>
                            <Link to="/events/batch-26-inauguration-2026">
                                <ArchiveImage src="/images/campus/batch26-welcome.webp" sizes="(min-width: 900px) 39vw, 90vw" />
                                <span>Welcoming Batch 26 to the Faculty</span>
                            </Link>
                        </figure>
                        <div>
                            <h3>Representing students</h3>
                            <p>Students elect the committee to speak on their behalf. If a concern affects your batch, <Link to="/contact">tell your representatives</Link> what happened and who is affected so they can raise it with the Faculty administration.</p>
                            <h3>Academic support and welfare</h3>
                            <p>We share <Link to="/news/ugs-exam-timetables-dec-2026">exam notices</Link> and help students find the right office for a question about studies, accommodation or financial support. The <Link to="/support">student support directory</Link> also lists confidential counselling contacts.</p>
                            <h3>Culture and sport</h3>
                            <p>Students celebrated the New Year together at <Link lang="si" to="/events/wasath-hiru-mangalyaya-2025">{getEventBySlug('wasath-hiru-mangalyaya-2025')?.title}</Link>. The Union archive also records an <Link to="/events/bfsu-cricket-match-2025">inter-batch cricket match</Link> in 2025.</p>
                            <h3>Community outreach and student leadership</h3>
                            <p>Students take the lead on projects for the Faculty and the wider community. Batch 24 organised an <Link to="/events/iced-coffee-dansala-2025">iced coffee dansala</Link>. Through <Link to="/events/sarasavi-panhida-2025">Sarasavi Panhida</Link>, BFSU ran A/L study sessions in Sinhala, English and Tamil for over 100 school students.</p>
                            <Button to="/events?society=BFSU" variant="ghost" arrow>Browse Union activities</Button>
                        </div>
                    </div>
                </Container>
            </section>
        </>
    );
};
