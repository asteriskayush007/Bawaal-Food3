import React from 'react';
import { Hero } from '../components/Hero';
import { AboutPreviewSection } from '../components/AboutPreviewSection';
import { ExperienceSection } from '../components/ExperienceSection';
import { FullBleedShowcase } from '../components/FullBleedShowcase';
import { PureQualitySection } from '../components/PureQualitySection';
import { CorridorsTakeAwaySection } from '../components/CorridorsTakeAwaySection';
import { BestsellersSection } from '../components/BestsellersSection';
import { FeelTheChangeCTA } from '../components/FeelTheChangeCTA';

export const HomePage: React.FC = () => {
  return (
    <main>
      <Hero />
      <AboutPreviewSection />
      <ExperienceSection />
      <FullBleedShowcase />
      <PureQualitySection />
      <CorridorsTakeAwaySection />
      <BestsellersSection />
      <FeelTheChangeCTA />
    </main>
  );
};
