import { useEffect, useState } from 'react';
import styles from './Hero.module.css';

export default function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className={styles.hero}>
      <div className={styles.glowOrb1} />
      <div className={styles.glowOrb2} />
      <div className={styles.glowOrb3} />

      <div className={`${styles.content} ${loaded ? styles.visible : ''}`}>
        <div className={styles.badge}>
          <span className={styles.badgeDot} />
          Video Portfolio
        </div>

        <h1 className={styles.title}>
          <span className={styles.titleLine}>Stories told</span>
          <span className={styles.titleLine}>
            through <span className={styles.gradient}>motion</span>
          </span>
        </h1>

        <p className={styles.subtitle}>
          A curated collection of cinematic work spanning nature, architecture,
          art, and commercial projects — brought to life through video.
        </p>

        <div className={styles.actions}>
          <a href="#portfolio" className={styles.primaryBtn}>
            <span>Explore Work</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <a href="#about" className={styles.secondaryBtn}>
            Learn More
          </a>
        </div>

        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statNumber}>50+</span>
            <span className={styles.statLabel}>Projects</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={styles.statNumber}>4K+</span>
            <span className={styles.statLabel}>Resolution</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={styles.statNumber}>12</span>
            <span className={styles.statLabel}>Awards</span>
          </div>
        </div>
      </div>

      <div className={styles.scrollIndicator}>
        <div className={styles.scrollMouse}>
          <div className={styles.scrollWheel} />
        </div>
      </div>
    </section>
  );
}
