import React from 'react';
import styles from './Navigation.module.css';
import logo from '../assets/logo.png';

const Navigation: React.FC = () => {
  return (
    <header className={styles.navbar}>
      <div className={styles.navLeft}>
        <div className={styles.logo}>
          <img src={logo} alt="Logo" className={styles.logoImg} />
          <span>Bookmark Manager</span>
        </div>
      </div>

      <div className={styles.navRight}>
        <nav className={styles.navLinks}>
          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </nav>
      </div>
    </header>
  );
};

export default Navigation;
