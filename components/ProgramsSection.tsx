import React from 'react';
import Image from 'next/image';
import { Sparkles, BookOpen, GraduationCap } from 'lucide-react';
import styles from './ProgramsSection.module.css';

const ProgramsSection = () => {
  return (
    <section id="program" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.sectionLabel}>Program Kami</span>
          <h2 className={styles.title}>Pilihan Program Belajar</h2>
          <p className={styles.subtitle}>
            Program yang dirancang sesuai kebutuhan setiap jenjang usia
          </p>
        </div>

        <div className={styles.grid}>
          {/* Card 1 */}
          <div className={`${styles.card} ${styles.cardYellow}`}>
            <div className={styles.cardHeader}>
              <div className={styles.iconWrapper} style={{ overflow: 'hidden' }}>
                <Image 
                  src="/children.png" 
                  alt="Pra-Sekolah Icon" 
                  width={36} 
                  height={36} 
                  style={{ mixBlendMode: 'multiply', objectFit: 'contain' }} 
                />
              </div>
              <h3 className={styles.cardTitle}>Pra-Sekolah</h3>
            </div>
            <div className={styles.cardSubtitle}>Persiapan Masuk SD</div>
            <p className={styles.description}>
              Belajar Calistung (Baca, Tulis, Hitung) dengan metode bermain yang menyenangkan. Anak siap dan percaya diri memasuki jenjang SD.
            </p>
            <div className={styles.priceWrapper}>
              <span className={styles.priceLabel}>Mulai</span>
              <span className={styles.priceValue}>Rp200.000/bulan</span>
            </div>
            <a href="#pendaftaran" className={styles.link}>
              Hubungi Kami →
            </a>
          </div>

          {/* Card 2 */}
          <div className={`${styles.card} ${styles.cardOrange}`}>
            <div className={styles.cardHeader}>
              <div className={styles.iconWrapper}>
                <BookOpen size={24} />
              </div>
              <h3 className={styles.cardTitle}>Sekolah Dasar</h3>
            </div>
            <div className={styles.cardSubtitle}>Semua Mata Pelajaran</div>
            <p className={styles.description}>
              Pendampingan tugas sekolah dan pendalaman materi untuk semua mata pelajaran. Anak lebih paham dan percaya diri di kelas.
            </p>
            <div className={styles.priceWrapper}>
              <span className={styles.priceLabel}>Mulai</span>
              <span className={styles.priceValue}>Rp200.000/bulan</span>
            </div>
            <a href="#pendaftaran" className={styles.link}>
              Hubungi Kami →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProgramsSection;
