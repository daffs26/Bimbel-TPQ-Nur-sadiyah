import React from 'react';
import Image from 'next/image';
import { Clock, Calendar, GraduationCap, Coins } from 'lucide-react';
import styles from './TpaSection.module.css';

export default function TpaSection() {
  return (
    <section id="tpq" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.left}>
          <span className={styles.label}>Program TPQ</span>
          <h2 className={styles.title}>Taman Pendidikan Al-Quran (TPQ)</h2>
          <p className={styles.description}>
            Bimbingan mengaji Al-Quran dengan metode yang sabar dan penuh kasih sayang. Anak-anak belajar membaca Al-Quran, doa harian, dan akhlak mulia dalam suasana yang nyaman dan kekeluargaan.
          </p>
          
          <ul className={styles.infoList}>
            <li>
              <div className={styles.icon}>
                <Clock size={18} style={{ color: '#E8630A' }} />
              </div>
              <span><strong>Jadwal:</strong> Siang – 16.00 WIB</span>
            </li>
            <li>
              <div className={styles.icon}>
                <Calendar size={18} style={{ color: '#E8630A' }} />
              </div>
              <span><strong>Hari:</strong> Senin – Jumat</span>
            </li>
            <li>
              <div className={styles.icon}>
                <GraduationCap size={18} style={{ color: '#E8630A' }} />
              </div>
              <span><strong>Usia:</strong> Pra-Sekolah & SD Kelas 1–6</span>
            </li>
            <li className={styles.priceItem}>
              <div className={styles.icon}>
                <Coins size={18} style={{ color: '#E8630A' }} />
              </div>
              <span><strong>Biaya:</strong> <span className={styles.priceBadge}>Rp35.000/bulan</span></span>
            </li>
          </ul>

          <a href="#pendaftaran" className={styles.ctaButton}>
            Daftar TPQ Sekarang
          </a>
        </div>
        
        <div className={styles.right}>
          <div className={styles.imageContainer}>
            <Image 
              src="/kegiatan_tpq.jpg" 
              alt="Kegiatan TPQ" 
              width={400} 
              height={300} 
              className={styles.tpqImage} 
            />
          </div>
        </div>
      </div>
    </section>
  );
}
