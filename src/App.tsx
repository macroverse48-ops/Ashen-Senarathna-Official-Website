import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { FloatingControls } from './components/FloatingControls';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { LoadingScreen } from './components/LoadingScreen';
import { MusicSection } from './components/MusicSection';
import { NAV_ITEMS, Navbar } from './components/Navbar';
import { SocialSection } from './components/SocialSection';
import { VideosSection } from './components/VideosSection';
import { WhatsAppSection } from './components/WhatsAppSection';
import { WorkbookSection } from './components/WorkbookSection';
import { computeScrollProgress } from './utils/portfolioLogic';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('ashen-theme');
      if (saved === 'dark' || saved === 'light') return saved;
    }
    return 'light';
  });
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isAutoScrolling, setIsAutoScrolling] = useState(false);

  const mainRef = useRef<HTMLDivElement | null>(null);
  const autoScrollRef = useRef(isAutoScrolling);
  autoScrollRef.current = isAutoScrolling;

  // Apply light/dark theme class to <html>
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    window.localStorage.setItem('ashen-theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  // Scroll to section cleanly (pauses auto-scroll so user controls win)
  const handleNavigate = useCallback((sectionId: string) => {
    setIsAutoScrolling(false);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleScrollTop = useCallback(() => {
    setIsAutoScrolling(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Track scroll progress & active section
  useEffect(() => {
    const onScroll = () => {
      const progress = computeScrollProgress(
        window.scrollY,
        document.documentElement.scrollHeight,
        window.innerHeight,
      );
      setScrollProgress(progress);
      setShowScrollTop(window.scrollY > 360);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = [...NAV_ITEMS.map((item) => item.id), 'workbook'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id === 'workbook' ? 'about' : entry.target.id;
            setActiveSection(id);
          }
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.05 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Pause auto-scroll automatically when user interacts or scrolls manually
  useEffect(() => {
    if (!isAutoScrolling) return;

    const pauseOnUserAction = () => {
      setIsAutoScrolling(false);
    };

    const pauseOnKey = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Space', ' '].includes(e.key)) {
        setIsAutoScrolling(false);
      }
    };

    window.addEventListener('wheel', pauseOnUserAction, { passive: true });
    window.addEventListener('touchstart', pauseOnUserAction, { passive: true });
    window.addEventListener('keydown', pauseOnKey);

    return () => {
      window.removeEventListener('wheel', pauseOnUserAction);
      window.removeEventListener('touchstart', pauseOnUserAction);
      window.removeEventListener('keydown', pauseOnKey);
    };
  }, [isAutoScrolling]);

  // Smooth Auto-Scroll loop that stops cleanly at the footer & respects reduced-motion
  useEffect(() => {
    if (!isAutoScrolling) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setIsAutoScrolling(false);
      return;
    }

    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      if (!autoScrollRef.current) return;
      const dt = Math.min(64, now - lastTime);
      lastTime = now;

      const footerEl = document.getElementById('site-footer');
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const footerStopY = footerEl
        ? Math.min(maxScroll, footerEl.offsetTop - window.innerHeight + footerEl.offsetHeight)
        : maxScroll;

      if (window.scrollY >= footerStopY - 2) {
        setIsAutoScrolling(false);
        return;
      }

      // Smooth 55px/sec drift without smooth-scroll fighting RAF
      window.scrollBy({ top: (dt / 1000) * 55, behavior: 'auto' });
      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [isAutoScrolling]);

  // GSAP subtle entrance and ScrollTrigger reveals (with reduced-motion guard)
  useEffect(() => {
    if (!loaded || !mainRef.current) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.hero-portrait', {
        scale: 0.96,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.utils.toArray<HTMLElement>('.reveal-up').forEach((el) => {
        gsap.from(el, {
          y: 24,
          opacity: 0,
          duration: 0.65,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      });
    }, mainRef);

    return () => ctx.revert();
  }, [loaded]);

  const handleToggleAutoScroll = useCallback(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;
    setIsAutoScrolling((prev) => !prev);
  }, []);

  return (
    <div ref={mainRef} className="min-h-screen flex flex-col overflow-x-hidden">
      {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}

      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      <main className="flex-1">
        <HeroSection onNavigate={handleNavigate} />
        <AboutSection />
        <WorkbookSection />
        <MusicSection />
        <VideosSection />
        <GallerySection />
        <SocialSection />
        <ContactSection />
        <WhatsAppSection />
      </main>

      <Footer onNavigate={handleNavigate} onScrollTop={handleScrollTop} />

      <FloatingControls
        isAutoScrolling={isAutoScrolling}
        onToggleAutoScroll={handleToggleAutoScroll}
        scrollProgress={scrollProgress}
        theme={theme}
        onToggleTheme={toggleTheme}
        onScrollTop={handleScrollTop}
        showScrollTop={showScrollTop}
      />
    </div>
  );
}
