import React from 'react';
import { Calendar, Clock } from 'lucide-react';
import styles from './ScheduleSection.module.css';

const ScheduleSection = () => {
  return (
    <section id="jadwal" className={styles.scheduleSection}>
      <div className="container">
        <div className={styles.header}>
          <span className={styles.label}>Jadwal</span>
          <h2 className={styles.title}>Jadwal Belajar</h2>
        </div>
        <div className={styles.cards}>
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <h3 className={styles.headerTitle}>BIMBEL</h3>
            </div>
            <div className={styles.cardBody}>
              <div className={styles.row}>
                <Calendar size={18} className={styles.icon} />
                <span className={styles.day}>Senin, Selasa, Rabu, Jumat</span>
              </div>
              <div className={styles.row}>
                <Clock size={18} className={styles.icon} />
                <span className={styles.timeBadge}>08.00 – 11.00 WIB</span>
              </div>
            </div>
          </div>
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <h3 className={styles.headerTitle}>TPQ</h3>
            </div>
            <div className={styles.cardBody}>
              <div className={styles.row}>
                <Calendar size={18} className={styles.icon} />
                <span className={styles.day}>Senin – Jumat</span>
              </div>
              <div className={styles.row}>
                <Clock size={18} className={styles.icon} />
                <span className={styles.timeBadge}>Siang – 16.00 WIB</span>
              </div>
            </div>
          </div>
        </div>
        <p className={styles.note}>
          * Jadwal dapat disesuaikan berdasarkan kesepakatan dengan Ibu Nurhayati
        </p>
      </div>
    </section>
  );
};

export default ScheduleSection;
