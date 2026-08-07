import { MapPin, Phone, BookOpen, Clock } from 'lucide-react';
import styles from './LocationSection.module.css';
import Link from 'next/link';

export default function LocationSection() {
  return (
    <section id="kontak" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.label}>Lokasi</span>
          <h2 className={styles.title}>Temukan Kami</h2>
        </div>

        <div className={styles.grid}>
          <div className={styles.mapContainer}>
            <iframe
              src="https://maps.google.com/maps?q=Bimbel%2FTPQ%20Nur%27sadiyah%20Kedoya%20Jakarta%20Barat&t=&z=17&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Peta Lokasi Bimbel/TPQ Nur'sadiyah"
            ></iframe>
          </div>

          <div className={styles.infoContainer}>
            <div className={styles.card}>
              <div className={styles.icon}>
                <MapPin size={20} style={{ color: '#E8630A' }} />
              </div>
              <div className={styles.cardContent}>
                <h3>Alamat</h3>
                <p>Jl. Adhikarya II No.104 1, RT.1/RW.2,<br />Kedoya Sel., Kec. Kb. Jeruk,<br />Kota Jakarta Barat, Daerah Khusus Ibukota Jakarta 11520</p>
                <a 
                  href="https://maps.app.goo.gl/ns7YHqpotc5b12Ta6" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className={styles.mapLink}
                >
                  Petunjuk Rute (Google Maps) ↗
                </a>
              </div>
            </div>

            <div className={styles.card}>
              <div className={styles.icon}>
                <Phone size={20} style={{ color: '#E8630A' }} />
              </div>
              <div className={styles.cardContent}>
                <h3>WhatsApp</h3>
                <p>+62 812-9598-9582</p>
              </div>
            </div>

            <div className={styles.card}>
              <div className={styles.icon}>
                <BookOpen size={20} style={{ color: '#E8630A' }} />
              </div>
              <div className={styles.cardContent}>
                <h3>Bimbel</h3>
                <p>Senin, Selasa, Rabu, Jumat<br />08.00–11.00 WIB</p>
              </div>
            </div>

            <div className={styles.card}>
              <div className={styles.icon}>
                <Clock size={20} style={{ color: '#E8630A' }} />
              </div>
              <div className={styles.cardContent}>
                <h3>TPQ</h3>
                <p>Senin–Jumat, Siang–16.00 WIB</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
