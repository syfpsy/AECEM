import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer id="contact" className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <span className={styles.logo}>AECEM</span>
            <p className={styles.tagline}>
              Cinematic storytelling through motion and light.
            </p>
          </div>

          <div className={styles.links}>
            <div className={styles.linkGroup}>
              <h4 className={styles.linkGroupTitle}>Portfolio</h4>
              <a href="#portfolio" className={styles.link}>All Work</a>
              <a href="#portfolio" className={styles.link}>Nature</a>
              <a href="#portfolio" className={styles.link}>Architecture</a>
              <a href="#portfolio" className={styles.link}>Commercial</a>
            </div>
            <div className={styles.linkGroup}>
              <h4 className={styles.linkGroupTitle}>Connect</h4>
              <a href="#contact" className={styles.link}>Email</a>
              <a href="#contact" className={styles.link}>Twitter</a>
              <a href="#contact" className={styles.link}>Instagram</a>
              <a href="#contact" className={styles.link}>Vimeo</a>
            </div>
          </div>
        </div>

        <div className={styles.divider} />

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            &copy; {new Date().getFullYear()} AECEM. All rights reserved.
          </p>
          <p className={styles.credit}>
            Crafted with care
          </p>
        </div>
      </div>
    </footer>
  );
}
