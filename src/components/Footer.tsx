// File: src/components/Footer.tsx
import React from 'react';
import styles from './Footer.module.css';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaRegCopyright } from 'react-icons/fa';


const Footer: React.FC = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContainer}>
        <div className={styles.footerBranding}>
  <h3>Bookmarks Manager</h3>
  <p>
    your personal space<br />
    save, organize, and access your favorite websites fast, simple and
    distraction-free
  </p>
</div>

        <div className={styles.footerColumn}>
          <h3>Contact Info</h3>
          <p><FaPhone /> (+27) 010 123 4567</p>
          <p><FaEnvelope /> Support@bookmarkmanager.com</p>
          <p><FaMapMarkerAlt /> Capetown, South Africa</p>
        </div>

<div className={styles.footerColumn}>
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#">about us</a></li>
            <li><a href="#">contact</a></li>
            <li><a href="#">Privacy policy</a></li>
            <li><a href="#">Term & conditions</a></li>
          </ul>
        </div>     

</div>

      <div className={styles.footerBottom}>
  <p>
    <FaRegCopyright /> 2025 Bookmark Manager. All rights reserved.
  </p>
</div>
    </footer>
  );
};

export default Footer;
