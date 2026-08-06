import React from 'react';
import styles from './TestimonialSection.module.css';

const testimonials = [
  {
    name: 'Ibu Ratna',
    program: 'Murid Pra-Sekolah',
    text: 'Anak saya yang tadinya belum bisa baca sama sekali, dalam 2 bulan sudah lancar membaca. Bunda sangat sabar dan perhatian. Terima kasih!',
    initials: 'IR',
    bgColor: '#E8630A',
  },
  {
    name: 'Ibu Sari',
    program: 'Murid SD',
    text: 'Alhamdulillah, anak saya jadi lebih semangat belajar sejak les di sini. Suasananya seperti di rumah sendiri, tidak tegang.',
    initials: 'IS',
    bgColor: '#1A3A5C',
  },
  {
    name: 'Bapak Andi',
    program: 'Murid SD',
    text: 'Nilai Matematika anak saya naik drastis setelah 3 bulan bimbel. Bunda benar-benar memahami cara belajar setiap anak.',
    initials: 'BA',
    bgColor: '#00796B',
  },
];

const TestimonialSection = () => {
  return (
    <section id="testimoni" className={styles.testimonialSection}>
      <div className="container">
        <div className={styles.header}>
          <span className={styles.label}>Testimoni</span>
          <h2 className={styles.title}>Kata Orang Tua Murid</h2>
        </div>
        <div className={styles.cards}>
          {testimonials.map((testi, idx) => (
            <div key={idx} className={styles.card}>
              <div className={styles.stars}>⭐⭐⭐⭐⭐</div>
              <p className={styles.quote}>{testi.text}</p>
              <div className={styles.author}>
                <div 
                  className={styles.avatar} 
                  style={{ backgroundColor: testi.bgColor }}
                >
                  {testi.initials}
                </div>
                <div className={styles.authorInfo}>
                  <h4>{testi.name}</h4>
                  <span>{testi.program}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
