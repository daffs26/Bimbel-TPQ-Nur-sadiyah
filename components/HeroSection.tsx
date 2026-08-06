import Link from 'next/link';
import Image from 'next/image';
import styles from './HeroSection.module.css';

const HeroSection = () => {
  return (
    <section className={styles.hero} id="beranda">
      <div className={styles.container}>
        <div className={styles.content}>
          <h1 className={styles.title}>
            Belajar <span className={styles.highlight}>Seru</span>,<br />
            Masa Depan Cerah
          </h1>
          <p className={styles.description}>
            Pendampingan belajar bimbel dan mengaji TPQ penuh kasih sayang untuk anak Pra-Sekolah hingga SD Kelas 6. Dengan suasana kekeluargaan yang nyaman sejak 2018.
          </p>
          <div className={styles.buttonGroup}>
            <Link href="#pendaftaran" className={styles.waButton}>
              Hubungi via WhatsApp
            </Link>
            <Link href="#program" className={styles.outlineButton}>
              Lihat Program
            </Link>
          </div>
        </div>
        
        <div className={styles.visual}>
          <div className={styles.imageContainer}>
            <Image 
              src="/bunda_mengajar.jpg" 
              alt="Bunda Mengajar" 
              width={400} 
              height={533} 
              className={styles.heroImage} 
              priority
            />
            {/* Decorative Elements */}
            <div className={`${styles.dot} ${styles.dotOrange}`}></div>
            <div className={`${styles.dot} ${styles.dotYellow}`}></div>
            <div className={`${styles.dot} ${styles.dotNavy}`}></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
