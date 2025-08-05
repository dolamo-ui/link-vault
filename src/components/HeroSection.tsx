import React from 'react';
import styles from './HeroSection.module.css';

const HeroSection: React.FC = () => {
  return (
    <section className={styles.heroSection}>
      <h1>Welcome to Bookmark Manager</h1>
      <p className={styles.introText}>
        This Bookmark Manager helps you organize your favorite websites into easy-to-access folders.
        Whether you're a student, developer, designer, or just someone who loves staying organized —
        this tool is made for you!
      </p>

      </section>
  );
};

export default HeroSection; 