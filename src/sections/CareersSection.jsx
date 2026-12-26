import { Link } from 'react-router-dom';
import { Container } from '../components/ui/Container';
import { Reveal } from '../components/ui/Reveal';
import { SectionHead } from '../components/ui/SectionHead';
import { careerPathways } from '../data/careerPathwaysData';

export const CareersSection = () => (
    <section aria-labelledby="careers-heading" className="border-y border-bfsu-line py-16 sm:py-24">
        <Container>
            <SectionHead id="careers-heading" title="Career pathways" lead="See how each specialisation connects to the work graduates do and the skills you can practise now." to="/careers" linkLabel="Compare pathways" />
            <div className="grid gap-8 md:grid-cols-3">
                {careerPathways.map(p => (
                    <Reveal key={p.code} className="border-t border-bfsu-line pt-5">
                        <Link className="link-underline text-lg font-semibold text-bfsu-gold-text" to={`/careers?track=${p.code}`}>{p.name}</Link>
                        <p className="mt-3 text-bfsu-muted">{p.summary}</p>
                    </Reveal>
                ))}
            </div>
        </Container>
    </section>
);
