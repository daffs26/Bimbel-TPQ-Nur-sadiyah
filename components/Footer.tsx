import styles from './Footer.module.css';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.accentLine}></div>
      <div className={styles.container}>
        <div className={styles.topRow}>
          <div className={styles.logoSection}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
              <img src="/logo.png" alt="Logo" style={{ height: '32px', width: 'auto', borderRadius: '4px' }} />
              <h2 className={styles.logo} style={{ margin: 0 }}>Bimbel/TPQ Nur&apos;sadiyah</h2>
            </div>
            <p className={styles.tagline}>Bimbingan Belajar dan TPQ dengan sentuhan hangat dan penuh kasih sayang.</p>
          </div>
          
          <div className={styles.linksSection}>
            <h3 className={styles.columnTitle}>Navigasi Cepat</h3>
            <nav className={styles.navLinks}>
              <Link href="#beranda">Beranda</Link>
              <Link href="#program">Program</Link>
              <Link href="#tpq">TPQ</Link>
              <Link href="#jadwal">Jadwal</Link>
              <Link href="#kontak">Kontak</Link>
            </nav>
          </div>
          
          <div className={styles.contactSection}>
            <h3 className={styles.columnTitle}>Hubungi Kami</h3>
            <p className={styles.contactText}>
              <span>WhatsApp:</span><br />
              +62 812-9598-9582
            </p>
            <p className={styles.contactText}>
              <span>Alamat:</span><br />
              Jl. Adhikarya II No.104 1, RT.1/RW.2, Kedoya Sel., Kec. Kb. Jeruk, Kota Jakarta Barat, Daerah Khusus Ibukota Jakarta 11520
            </p>
          </div>
        </div>
        
        <div className={styles.bottomRow}>
          <p className={styles.copyright}>© {new Date().getFullYear()} Bimbel/TPQ Nur&apos;sadiyah. Hak Cipta Dilindungi.</p>
        </div>
      </div>
    </footer>
  );
}
