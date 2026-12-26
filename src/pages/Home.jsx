import { AboutSection } from '../sections/AboutSection';
import React from 'react';
import { CommunitySection } from '../sections/CommunitySection';
import { HeroSection } from '../sections/HeroSection';
import { AnniversarySection } from '../sections/AnniversarySection';
import { DepartmentsSection } from '../sections/DepartmentsSection';
import { EventsSection } from '../sections/EventsSection';
import { LifeSection } from '../sections/LifeSection';
import { NewsSection } from '../sections/NewsSection';
import { CareersSection } from '../sections/CareersSection';
import { SocietiesSection } from '../sections/SocietiesSection';
import { WelcomeSection } from '../sections/WelcomeSection';
import { QuickLinksSection } from '../sections/QuickLinksSection';
import { usePageMeta } from '../utils/usePageMeta';

export const Home = () => {
    usePageMeta({});
    return (
        <>
            <HeroSection />
            <AboutSection />
            <AnniversarySection />
            <NewsSection />
            <EventsSection />
            <LifeSection />
            <CommunitySection />
            <SocietiesSection />
            <DepartmentsSection />
            <CareersSection />
            <WelcomeSection />
            <QuickLinksSection />
        </>
    );
};
