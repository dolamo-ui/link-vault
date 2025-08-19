import React from 'react';
import styles from './Navigation.module.css';
import logo from '../assets/logo.png';

interface NavigationProps {
  searchQuery: string;
  setSearchQuery: React.Dispatch<React.SetStateAction<string>>;
}

const Navigation: React.FC<NavigationProps> = ({ searchQuery, setSearchQuery }) => {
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

        {/* Optional: Search input */}
        <input
          type="text"
          placeholder="Search bookmarks..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className={styles.searchInput} // Add style in CSS if needed
        />
      </div>
    </header>
  );
};

export default Navigation;
