import { SeasonProvider } from './context/SeasonContext';
import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { Atmosphere } from './components/Atmosphere';
import { WelcomeIntro } from './components/WelcomeIntro';
import { Home } from './pages/Home';

const page = (load, name) => lazy(async () => ({ default: (await load())[name] }));
const SupportPage = page(() => import('./pages/SupportPage'), 'SupportPage');
const GalleryPage = page(() => import('./pages/GalleryPage'), 'GalleryPage');
const AboutUs = page(() => import('./pages/AboutUs'), 'AboutUs');
const NewsPage = page(() => import('./pages/NewsPage'), 'NewsPage');
const SingleNewsPage = page(() => import('./pages/SingleNewsPage'), 'SingleNewsPage');
const EventsPage = page(() => import('./pages/EventsPage'), 'EventsPage');
const SingleEventPage = page(() => import('./pages/SingleEventPage'), 'SingleEventPage');
const ContactPage = page(() => import('./pages/ContactPage'), 'ContactPage');
const AcademicsPage = page(() => import('./pages/AcademicsPage'), 'AcademicsPage');
const DepartmentPage = page(() => import('./pages/DepartmentPage'), 'DepartmentPage');
const SocietiesPage = page(() => import('./pages/SocietiesPage'), 'SocietiesPage');
const SocietyPage = page(() => import('./pages/SocietyPage'), 'SocietyPage');
const CareersPage = page(() => import('./pages/CareersPage'), 'CareersPage');
const ResourcesPage = page(() => import('./pages/ResourcesPage'), 'ResourcesPage');
const TenYearsPage = page(() => import('./pages/TenYearsPage'), 'TenYearsPage');
const NotFoundPage = page(() => import('./pages/NotFoundPage'), 'NotFoundPage');

function App({ study }) {
    return (
        <ThemeProvider preview={study?.theme}>
          <SeasonProvider preview={study?.scene}>
            <Atmosphere />
            {!study && <WelcomeIntro />}
            <Router>
                <div className="flex min-h-screen flex-col font-sans text-bfsu-ink">
                    <a
                        href="#main"
                        className="sr-only z-[60] rounded-full bg-bfsu-btn px-5 py-3 text-sm font-semibold text-bfsu-btn-fg focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
                    >
                        Skip to content
                    </a>
                    <Navbar />

                    <main id="main" tabIndex={-1} className="flex-grow">
                        <Suspense fallback={<div className="min-h-screen" role="status"><span className="sr-only">Loading page</span></div>}>
                            <ScrollToTop />
                            <Routes>
                                <Route path="/" element={<Home />} />
                                <Route path="/about" element={<AboutUs />} />
                                <Route path="/news" element={<NewsPage />} />
                                <Route path="/news/:slug" element={<SingleNewsPage />} />
                                <Route path="/events" element={<EventsPage />} />
                                <Route path="/events/:slug" element={<SingleEventPage />} />
                                <Route path="/academics" element={<AcademicsPage />} />
                                <Route path="/academics/:dept" element={<DepartmentPage />} />
                                <Route path="/societies" element={<SocietiesPage />} />
                                <Route path="/societies/:id" element={<SocietyPage />} />
                                <Route path="/careers" element={<CareersPage />} />
                                <Route path="/support" element={<SupportPage />} />
                                <Route path="/gallery" element={<GalleryPage />} />
                                <Route path="/resources" element={<ResourcesPage />} />
                                <Route path="/10-years" element={<TenYearsPage />} />
                                <Route path="/contact" element={<ContactPage />} />
                                <Route path="*" element={<NotFoundPage />} />
                            </Routes>
                        </Suspense>
                    </main>

                    <Footer />
                </div>
            </Router>
          </SeasonProvider>
        </ThemeProvider>
    );
}

export default App;
