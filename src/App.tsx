import { useEffect, useRef } from 'react';
import Lenis from '@studio-freight/lenis';
import { motion } from 'framer-motion';
import Scene3D from './components/Scene3D';
import './App.css';

function App() {
  const scrollProgress = useRef<number>(0);

  // Smooth scroll with Lenis
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 2,
    });

    let cancelled = false;
    function raf(time: number) {
      if (cancelled) return;
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      cancelled = true;
      lenis.destroy();
    };
  }, []);

  // Track scroll progress for 3D object
  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollHeight > 0) {
        scrollProgress.current = window.scrollY / scrollHeight;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Animation variants — use 'as const' tuples for Framer Motion ease type
  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
    },
  };

  const fadeInScale = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 1, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
    },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  };

  return (
    <div className="app">
      {/* 3D Scene Overlay — fixed behind content */}
      <Scene3D scrollProgress={scrollProgress} />

      {/* Navigation */}
      <nav className="nav">
        <motion.div
          className="nav-logo"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          MARLBORO
        </motion.div>
        <motion.div
          className="nav-links"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <a href="#heritage">Heritage</a>
          <a href="#product">Product</a>
          <a href="#craft">Craft</a>
          <a href="#philosophy">Philosophy</a>
        </motion.div>
      </nav>

      {/* ──────────── HERO ──────────── */}
      <section className="section hero-section">
        <div className="hero-content">
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          >
            <h1 className="hero-title">
              <span className="hero-title-line">MARLBORO</span>
              <span className="hero-title-line hero-title-red">RED</span>
            </h1>
          </motion.div>

          <motion.p
            className="hero-subtitle"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
          >
            The Original. Since 1924.
          </motion.p>

          <motion.div
            className="hero-scroll-indicator"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.4 }}
          >
            <div className="scroll-line" />
            <span>Scroll to explore</span>
          </motion.div>
        </div>
      </section>

      {/* ──────────── HERITAGE ──────────── */}
      <section className="section heritage-section" id="heritage">
        <motion.div
          className="section-inner"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer}
        >
          <motion.span className="section-label" variants={fadeInUp}>
            01 — Heritage
          </motion.span>
          <motion.h2 className="section-title" variants={fadeInUp}>
            A Legacy of<br />Bold Character
          </motion.h2>
          <motion.p className="section-text" variants={fadeInUp}>
            Born in the rugged landscapes of the American West, Marlboro Red
            has defined the spirit of independence for over a century. Each
            filter tells a story of craftsmanship, each inhale a testament
            to uncompromising quality.
          </motion.p>
          <motion.p className="section-text" variants={fadeInUp}>
            The iconic red and white design, recognized worldwide,
            represents more than a brand — it's a symbol of the bold,
            the authentic, the unapologetically original.
          </motion.p>
        </motion.div>
      </section>

      {/* ──────────── PRODUCT ──────────── */}
      <section className="section product-section" id="product">
        <motion.div
          className="section-inner product-inner"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
        >
          <motion.span className="section-label" variants={fadeInUp}>
            02 — Product
          </motion.span>
          <motion.h2 className="section-title" variants={fadeInUp}>
            Crafted for<br />the Discerning
          </motion.h2>
          <div className="product-grid">
            <motion.div className="product-card" variants={fadeInUp}>
              <div className="product-card-number">01</div>
              <h3>Full Flavor</h3>
              <p>
                A rich, robust tobacco blend that delivers the signature
                Marlboro taste — bold, smooth, and unmistakably original.
              </p>
            </motion.div>
            <motion.div className="product-card" variants={fadeInUp}>
              <div className="product-card-number">02</div>
              <h3>Premium Blend</h3>
              <p>
                Selected from the finest tobacco leaves, aged to perfection
                and crafted with precision for a consistently refined experience.
              </p>
            </motion.div>
            <motion.div className="product-card" variants={fadeInUp}>
              <div className="product-card-number">03</div>
              <h3>Iconic Design</h3>
              <p>
                The unmistakable red and white packaging — a design icon
                that has remained timeless for generations.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* ──────────── CRAFT ──────────── */}
      <section className="section craft-section" id="craft">
        <motion.div
          className="section-inner craft-inner"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer}
        >
          <motion.span className="section-label" variants={fadeInUp}>
            03 — Craft
          </motion.span>
          <motion.h2 className="section-title craft-title" variants={fadeInUp}>
            The Art of<br />Perfection
          </motion.h2>
          <motion.blockquote className="craft-quote" variants={fadeInUp}>
            "Quality is not an act, it is a habit.<br />
            Every detail matters, from the selection<br />
            of leaf to the final draw."
          </motion.blockquote>
        </motion.div>
      </section>

      {/* ──────────── PHILOSOPHY ──────────── */}
      <section className="section philosophy-section" id="philosophy">
        <motion.div
          className="section-inner philosophy-inner"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer}
        >
          <motion.h2 className="philosophy-title" variants={fadeInScale}>
            Be<br />Red.
          </motion.h2>
          <motion.p className="philosophy-text" variants={fadeInUp}>
            Boldness isn't given. It's earned.
          </motion.p>
        </motion.div>
      </section>

      {/* ──────────── FOOTER ──────────── */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-brand">MARLBORO RED</div>
          <div className="footer-links">
            <a href="#">Terms</a>
            <a href="#">Privacy</a>
            <a href="#">Contact</a>
          </div>
          <div className="footer-copy">&copy; 2024 Philip Morris. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
}

export default App;
