import React from 'react';
import { Star, GraduationCap, Calendar } from 'lucide-react';
import styles from './StatsStrip.module.css';

const StatsStrip = () => {
  return (
    <section className={styles.statsStrip}>
      <div className={styles.container}>
        <div className={styles.statItem}>
          <div className={styles.iconWrapper}>
            <Star size={28} className={styles.lucideIcon} />
          </div>
          <div className={styles.statValue}>7+</div>
          <div className={styles.statLabel}>Tahun Pengalaman</div>
        </div>
        
        <div className={styles.divider}></div>
        
        <div className={styles.statItem}>
          <div className={styles.iconWrapper}>
            <GraduationCap size={28} className={styles.lucideIcon} />
          </div>
          <div className={styles.statValue}>50+</div>
          <div className={styles.statLabel}>Murid Alumni</div>
        </div>
        
        <div className={styles.divider}></div>
        
        <div className={styles.statItem}>
          <div className={styles.iconWrapper}>
            <Calendar size={28} className={styles.lucideIcon} />
          </div>
          <div className={styles.statValue}>5 Hari</div>
          <div className={styles.statLabel}>Senin – Jumat</div>
        </div>
      </div>
    </section>
  );
};

export default StatsStrip;
