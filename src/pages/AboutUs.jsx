import { Container } from '../components/ui/Container';
import { Typography } from '../components/ui/Typography';
import { Reveal } from '../components/ui/Reveal';
import { Button } from '../components/ui/Button';
import { PhotoViewer } from '../components/PhotoViewer';
import { siteConfig } from '../data/siteConfig';
import { committeeData } from '../data/committeeData';
import { usePageMeta } from '../utils/usePageMeta';

const Poster = ({ item }) => (
    <PhotoViewer images={[item.poster]} title={item.label}>
        {open => (
            <button type="button" className="zoom max-w-md" onClick={() => open(0)}>
                <img src={item.poster} alt={item.alt} width={item.width} height={item.height} loading="lazy" />
                <span className="block py-3 text-sm">Enlarge poster</span>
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
                <Container>
                    <Typography variant="h1" className="animate-rise">Our Union</Typography>
                    <Reveal className="union-story">
                        <div>
                            <Typography variant="lead">{siteConfig.union.description}</Typography>
                            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3">
                                {show && <Button to="/about#committee" arrow>Meet the committee</Button>}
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
                            <h2 id="committee-heading" className="type-h2">{current.label}</h2>
                            <p>Announced {current.announced}</p>
                        </div>
                        <ul className={current.poster ? "roster portraits" : "roster"}>
                            {current.members.map(({ name, role, portrait }) => (
                                <li key={name}>
                                    {current.poster && portrait && <img loading="lazy" width="116" height="128" alt="" src={`/committee/${portrait}.webp`} />}
                                    <span lang="si">{name}</span>
                                    <span>{role}</span>
                                </li>
                            ))}
                        </ul>
                        {seniorAdvisor && <p>{seniorAdvisor.role} <a href={`mailto:${seniorAdvisor.email}`}>{seniorAdvisor.name}</a></p>}
                        {current.poster && <Poster item={current} />}
                        <div className="references">
                            <a href={current.artwork}>Original poster on Facebook</a>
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
        </>
    );
};
