import { Container } from '../components/ui/Container';
import { Typography } from '../components/ui/Typography';
import { Button } from '../components/ui/Button';
import { Reveal } from '../components/ui/Reveal';
import { ArchiveImage } from '../components/ArchiveImage';

export const CommunitySection = () => (
    <section className="border-y border-bfsu-line bg-bfsu-subtle/50 py-16 sm:py-24">
        <Container>
            <div className="grid items-center gap-10 md:grid-cols-2 lg:gap-16">
                <Reveal>

                    <Typography variant="h2">Find support</Typography>
                    <Typography variant="p" className="mb-7 mt-5">Find a counsellor, check hostel arrangements or get the right form for a travel concession. You can also raise a concern with your representatives.</Typography>
                    <div className="flex flex-wrap gap-3">
                        <Button to="/support" arrow>Student support</Button>
                        <Button to="/about#committee" variant="secondary">Union committee</Button>
                    </div>
                </Reveal>
                <Reveal>
                    <ArchiveImage src="/images/hanthana-trip.webp" sizes="(min-width: 768px) 540px, 100vw" className="h-auto w-full rounded-2xl border border-bfsu-line shadow-soft" />
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                        <span className="text-sm text-bfsu-muted">Hanthana, BFSU / Batch 24</span>
                        <Button to="/gallery" variant="ghost" arrow>View gallery</Button>
                    </div>
                </Reveal>
            </div>
        </Container>
    </section>
);
