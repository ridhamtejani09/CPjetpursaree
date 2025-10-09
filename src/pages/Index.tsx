import React from 'react';
import HeroSection from '@/components/HeroSection';
import CategoriesSection from '@/components/CategoriesSection';
import FeaturedManufacturers from '@/components/FeaturedManufacturers';
import WhyJetpurSection from '@/components/WhyJetpurSection';
import TestimonialsSection from '@/components/TestimonialsSection';

const Index = () => {
  return (
    <>
      <HeroSection />
      <CategoriesSection />
      <FeaturedManufacturers />
      <WhyJetpurSection />
      <TestimonialsSection />
    </>
  );
};

export default Index;
