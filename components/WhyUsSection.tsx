import React from 'react';
import { Heart, Award, Users, Clock } from 'lucide-react';
import styles from './WhyUsSection.module.css';

export default function WhyUsSection() {
  const usps = [
    {
      icon: <Heart size={24} style={{ color: '#E8630A' }} />,
      title: 'Pendekatan Keibuan',
      desc: 'Ibu Nurhayati memahami psikologi setiap anak. Pembelajaran dilakukan dengan sabar, lembut, dan penuh perhatian seperti belajar bersama ibu sendiri.',
      borderColor: '#E8630A'
    },
    {
      icon: <Award size={24} style={{ color: '#F9C74F' }} />,
      title: 'Pengalaman 7+ Tahun',
      desc: 'Sejak 2018, Ibu Nurhayati telah mendampingi ratusan anak dari berbagai jenjang. Pengalaman panjang yang menghasilkan metode mengajar yang teruji.',
      borderColor: '#F9C74F'
    },
    {
      icon: <Users size={24} style={{ color: '#1A3A5C' }} />,
      title: 'Suasana Kekeluargaan',
      desc: 'Bukan sekadar tempat les tapi rumah kedua untuk belajar. Anak-anak merasa nyaman, aman, dan semangat setiap kali datang.',
      borderColor: '#1A3A5C'
    },
    {
      icon: <Clock size={24} style={{ color: '#2ECC71' }} />,
      title: 'Jadwal Fleksibel',
      desc: 'Jam belajar yang bisa disesuaikan dengan kebutuhan anak dan orang tua. Kami memahami kesibukan keluarga modern.',
      borderColor: '#2ECC71'
    }
  ];

  return (
    <section id="keunggulan" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.label}>Mengapa Kami</span>
          <h2 className={styles.title}>Keunggulan Belajar di Bimbel/TPQ Nur&apos;sadiyah</h2>
        </div>
        
        <div className={styles.grid}>
          {usps.map((usp, idx) => (
            <div 
              key={idx} 
              className={styles.card}
              style={{ borderLeftColor: usp.borderColor }}
            >
              <div className={styles.iconWrapper}>{usp.icon}</div>
              <h3 className={styles.cardTitle}>{usp.title}</h3>
              <p className={styles.cardDesc}>{usp.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
