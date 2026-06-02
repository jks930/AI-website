import React from 'react';
import Hero from '../components/home/Hero';
import About from '../components/home/About';
import Compare from '../components/home/Compare';
import Apis from '../components/home/Apis';
import FAQ from '../components/home/FAQ';
import Team from '../components/home/Team';
import Methodology from '../components/home/Methodology';
import TrackRecord from '../components/home/TrackRecord';
import Partners from '../components/home/Partners';
import Empanelment from '../components/home/Empanelment';

const Home = () => {
  return (
    <main className="flex-grow">
      <Hero />
      <About />
      <Compare />
      <Apis />
      <FAQ />
      <Team />
      <Methodology />
      <TrackRecord />
      <Partners />
      <Empanelment />
    </main>
  );
};

export default Home;
