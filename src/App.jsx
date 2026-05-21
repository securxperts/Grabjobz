import React, { useEffect } from 'react';

// Force scroll to top on initial load and refresh
if (typeof window !== 'undefined') {
  if ('scrollRestoration' in window.history) {
    window.history.scrollRestoration = 'manual';
  }
  window.scrollTo(0, 0);
}
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import HomePage from './pages/Home/Home';
import Recruiter from './pages/Recruiter/Recruiter';
import Candidate from './pages/Candidate/Candidate';
import About from './pages/About/About';
import Pricing from './pages/Pricing/Pricing';
import Contact from './pages/Contact/Contact.jsx';
import Privacy from './pages/Privacy/Privacy';
import Terms from './pages/Terms/Terms';
import Cookie from './pages/Cookie-policy/Cookie';
import Footer from './components/Footer';
import NotFound from './pages/NotFound/NotFound';

/* ── Global scroll-fade observer ── */
function ScrollFadeObserver() {
  const { pathname } = useLocation();

  useEffect(() => {
    let observer;
    const timer = setTimeout(() => {
      const targets = document.querySelectorAll('h1, h2, h3, h4, h5, p, li, button, img, .scroll-fade, .stat-item, .animate-text-slide');

      targets.forEach((el) => {
        if (!el.classList.contains('scroll-fade')) {
          el.classList.add('scroll-fade');
        }
      });

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');

              if (entry.target.classList.contains('animate-text-slide')) {
                entry.target.classList.remove('in-view');
                entry.target.offsetWidth;
                entry.target.classList.add('in-view');
              }
            } else {
              entry.target.classList.remove('is-visible');
              if (entry.target.classList.contains('animate-text-slide')) {
                entry.target.classList.remove('in-view');
              }
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );

      targets.forEach((el) => observer.observe(el));
    }, 80);

    return () => {
      clearTimeout(timer);
      if (observer) observer.disconnect();
    };
  }, [pathname]);

  return null;
}

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function MainContent() {
  const location = useLocation();

  return (
    <>
      <ScrollToTop />
      <ScrollFadeObserver />
      <Header />
      <main
        key={location.pathname}
        className="flex-1 animate-fade-in"
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/candidate" element={<Candidate />} />
          <Route path="/_debug" element={<div style={{ padding: 40, fontSize: 20 }}>Debug: React is rendering</div>} />

          <Route path="/recruiter" element={<Recruiter />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/Pricing" element={<Pricing />} />

          <Route path="/about/*" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/cookie-policy" element={<Cookie />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}



export default function App() {
  return (
    <Router>
      <MainContent />
    </Router>
  );
}

