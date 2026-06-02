import React, { useEffect } from 'react';
import PageBanner from '../components/layout/PageBanner';
import MainServices from '../components/services/MainServices';
import ProblemsDefeated from '../components/services/ProblemsDefeated';
import ApiPlatform from '../components/services/ApiPlatform';

const ServicesPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="flex-grow">
      <MainServices />
      <ProblemsDefeated />
      <ApiPlatform />
    </main>
  );
};

export default ServicesPage;
