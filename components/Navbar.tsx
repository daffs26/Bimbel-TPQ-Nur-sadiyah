'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './Navbar.module.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const navLinks = [
    { name: 'Beranda', href: '#beranda' },
    { name: 'Program', href: '#program' },
    { name: 'TPQ', href: '#tpq' },
    { name: 'Jadwal', href: '#jadwal' },
    { name: 'Kontak', href: '#kontak' },
  ];

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        <Link href="#beranda" className={styles.logo}>
          <Image src="/logo.png" alt="Logo" width={32} height={32} className={styles.logoImage} />
          <span>Bimbel/TPQ Nur&apos;sadiyah</span>
        </Link>

        {/* Desktop Nav */}
        <nav className={styles.desktopNav}>
          <ul className={styles.navLinks}>
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link href={link.href} className={styles.navLink}>
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="#pendaftaran" className={styles.ctaButton}>
            Daftar Sekarang
          </Link>
        </nav>

        {/* Mobile Hamburger */}
        <button
          className={`${styles.hamburger} ${mobileMenuOpen ? styles.open : ''}`}
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Mobile Nav Overlay */}
        <div className={`${styles.mobileMenu} ${mobileMenuOpen ? styles.mobileOpen : ''}`}>
          <ul className={styles.mobileNavLinks}>
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link href={link.href} className={styles.mobileNavLink} onClick={() => setMobileMenuOpen(false)}>
                  {link.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="#pendaftaran" className={styles.mobileCtaButton} onClick={() => setMobileMenuOpen(false)}>
                Daftar Sekarang
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
