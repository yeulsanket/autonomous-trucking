import { useEffect } from 'react';
import './styles/globals.css';
import { useIntersectionObserver } from './hooks/useIntersectionObserver';
import { useParallax } from './hooks/useParallax';

import AnnouncementBanner from './components/AnnouncementBanner';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ConstellationSection from './components/ConstellationSection';
import SplitSection from './components/SplitSection';
import PlatformBento from './components/PlatformBento';
import TechCards from './components/TechCards';
import SafetyBanner from './components/SafetyBanner';

import InsightsSection from './components/InsightsSection';
import Footer from './components/Footer';
import Loader from './components/Loader';
import CustomCursor from './components/CustomCursor';
import SmoothScroll from './components/SmoothScroll';
import { useState } from 'react';

export default function App() {
  // Scroll-driven animations
  useIntersectionObserver('.fade-in, .slide-left, .slide-right, .slide-left-stagger');
  useParallax('.parallax-card');

  // Scroll progress bar
  useEffect(() => {
    const bar = document.getElementById('scroll-progress');
    const onScroll = () => {
      const scrolled = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const pct = total > 0 ? (scrolled / total) * 100 : 0;
      if (bar) bar.style.width = `${pct}%`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Magnetic button effect
  useEffect(() => {
    const STRENGTH = 0.38;
    const els = document.querySelectorAll('.btn-magenta, .panelCTA');

    const handlers = Array.from(els).map(el => {
      const enter = (e) => {
        const { left, top, width, height } = el.getBoundingClientRect();
        const cx = left + width / 2;
        const cy = top + height / 2;
        const dx = (e.clientX - cx) * STRENGTH;
        const dy = (e.clientY - cy) * STRENGTH;
        el.style.transform = `translate(${dx}px, ${dy}px)`;
      };
      const leave = () => {
        el.style.transform = '';
        el.style.transition = 'transform 0.4s var(--ease-smooth)';
        setTimeout(() => { el.style.transition = ''; }, 400);
      };
      const move = (e) => {
        const { left, top, width, height } = el.getBoundingClientRect();
        const cx = left + width / 2;
        const cy = top + height / 2;
        const dx = (e.clientX - cx) * STRENGTH;
        const dy = (e.clientY - cy) * STRENGTH;
        el.style.transform = `translate(${dx}px, ${dy}px)`;
      };
      el.addEventListener('mouseenter', enter);
      el.addEventListener('mousemove', move);
      el.addEventListener('mouseleave', leave);
      return { el, enter, move, leave };
    });

    return () => {
      handlers.forEach(({ el, enter, move, leave }) => {
        el.removeEventListener('mouseenter', enter);
        el.removeEventListener('mousemove', move);
        el.removeEventListener('mouseleave', leave);
      });
    };
  }, []);

  const [loading, setLoading] = useState(true);

  return (
    <>
      <div className="noise" />
      <SmoothScroll />
      <CustomCursor />
      {loading && <Loader onComplete={() => setLoading(false)} />}

      <AnnouncementBanner />
      <Navbar />

      <main>
        <HeroSection loading={loading} />
        <ConstellationSection />
        <SplitSection />
        <PlatformBento />
        <TechCards />
        <SafetyBanner />

        <InsightsSection />
      </main>

      <Footer />
    </>
  );
}
