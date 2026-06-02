import React, { useEffect } from 'react';
import PageBanner from '../components/layout/PageBanner';
import FaqAccordion from '../components/faq/FaqAccordion';
import WhyChooseUs from '../components/faq/WhyChooseUs';
import FeatureSteps from '../components/faq/FeatureSteps';

const FaqPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="flex-grow">
      <FaqAccordion />
      <WhyChooseUs />
      <FeatureSteps />
    </main>
  );
};

export default FaqPage;
