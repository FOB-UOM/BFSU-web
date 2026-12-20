import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { WelcomeIntro } from './components/WelcomeIntro';
import { SupportPage } from './pages/SupportPage';
import { GalleryPage } from './pages/GalleryPage';
import { Home } from './pages/Home';
import { AboutUs } from './pages/AboutUs';
import { NewsPage } from './pages/NewsPage';
import { SingleNewsPage } from './pages/SingleNewsPage';
import { EventsPage } from './pages/EventsPage';
import { SingleEventPage } from './pages/SingleEventPage';
import { ContactPage } from './pages/ContactPage';
import { AcademicsPage } from './pages/AcademicsPage';
import { DepartmentPage } from './pages/DepartmentPage';
import { SocietiesPage } from './pages/SocietiesPage';
import { CareersPage } from './pages/CareersPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { TenYearsPage } from './pages/TenYearsPage';
import { NotFoundPage } from './pages/NotFoundPage';

function App() {
    return (
        <ThemeProvider>
            <WelcomeIntro />
            <Router>
                <ScrollToTop />
                <div className="flex min-h-screen flex-col font-sans text-bfsu-ink">
                    <a
                        href="#main"
                        className="sr-only z-[60] rounded-full bg-bfsu-btn px-5 py-3 text-sm font-semibold text-bfsu-btn-fg focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
                    >
                        Skip to content
                    </a>
                    <Navbar />

                    <main id="main" tabIndex={-1} className="flex-grow">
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
                            <Route path="/careers" element={<CareersPage />} />
                            <Route path="/support" element={<SupportPage />} />
                            <Route path="/gallery" element={<GalleryPage />} />
                            <Route path="/resources" element={<ResourcesPage />} />
                            <Route path="/10-years" element={<TenYearsPage />} />
                            <Route path="/contact" element={<ContactPage />} />
                            <Route path="*" element={<NotFoundPage />} />
                        </Routes>
                    </main>

                    <Footer />
                </div>
            </Router>
        </ThemeProvider>
    );
}

export default App;
