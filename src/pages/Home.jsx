import React from 'react';
import { HeroSection } from '../sections/HeroSection';
import { AnniversarySection } from '../sections/AnniversarySection';
import { DepartmentsSection } from '../sections/DepartmentsSection';
import { EventsSection } from '../sections/EventsSection';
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
            <AnniversarySection />
            <DepartmentsSection />
            <EventsSection />
            <NewsSection />
            <CareersSection />
            <SocietiesSection />
            <WelcomeSection />
            <QuickLinksSection />
        </>
    );
};
