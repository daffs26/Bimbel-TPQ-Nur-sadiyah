'use client';

import styles from './FloatingWhatsApp.module.css';

export default function FloatingWhatsApp() {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Analytics or other logic can go here
  };

  return (
    <a 
      href="https://wa.me/6281295989582?text=Halo%20Bunda,%20saya%20ingin%20bertanya%20tentang%20program%20bimbel/TPQ."
      className={styles.floatingButton}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      aria-label="Chat via WhatsApp"
    >
      <div className={styles.iconWrapper}>
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
        </svg>
      </div>
    </a>
  );
}
