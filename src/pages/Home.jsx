import React from 'react';
import { HeroSection } from '../sections/HeroSection';
import { AnniversarySection } from '../sections/AnniversarySection';
import { QuickLinksSection } from '../sections/QuickLinksSection';
import { NewsSection } from '../sections/NewsSection';
import { WelcomeSection } from '../sections/WelcomeSection';
import { AboutSection } from '../sections/AboutSection';
import { EventsSection } from '../sections/EventsSection';
import { usePageMeta } from '../utils/usePageMeta';

export const Home = () => {
    usePageMeta({});
    return (
        <>
            <HeroSection />
            <AnniversarySection />
            <QuickLinksSection />
            <NewsSection />
            <WelcomeSection />
            <AboutSection />
            <EventsSection />
        </>
    );
};
