'use client';

import React, { useState, useRef } from 'react';
import { MessageCircle, CheckCircle2 } from 'lucide-react';
import { sanitizeInput, validateName, validatePhone, validateAge } from '../utils/security';
import { logger } from '../utils/logger';
import styles from './RegistrationForm.module.css';

const RegistrationForm = () => {
  const [parentName, setParentName] = useState('');
  const [waNumber, setWaNumber] = useState('');
  const [childName, setChildName] = useState('');
  const [childAge, setChildAge] = useState('');
  const [serviceType, setServiceType] = useState('');
  const [subProgram, setSubProgram] = useState('');
  const [consultationText, setConsultationText] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [redirectUrl, setRedirectUrl] = useState('');
  const [error, setError] = useState('');
  const errorRef = useRef<HTMLDivElement>(null);

  const bimbelPrograms = [
    'Pra-Sekolah (Persiapan SD)',
    'SD Kelas 1–6 (Semua Mapel)'
  ];

  const tpqPrograms = [
    'Pra-Sekolah (Pengenalan Iqra)',
    'SD Kelas 1–6 (Mengaji Al-Quran)'
  ];

  const handleServiceTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setServiceType(e.target.value);
    setSubProgram('');
    setError('');
  };

  const triggerError = (msg: string) => {
    setError(msg);
    setTimeout(() => {
      if (errorRef.current) {
        errorRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 50);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      // 1. Validation checks
      if (!parentName || !waNumber || !childName || !childAge || !serviceType) {
        triggerError('Harap isi semua kolom wajib yang bertanda bintang (*).');
        return;
      }

      if (!validateName(parentName)) {
        triggerError('Nama Lengkap Orang Tua hanya boleh berisi huruf dan spasi (2-50 karakter).');
        return;
      }

      if (!validatePhone(waNumber)) {
        triggerError('Nomor WhatsApp tidak valid. Silakan masukkan nomor telepon yang benar (9-15 digit).');
        return;
      }

      if (!validateName(childName)) {
        triggerError('Nama Lengkap Anak hanya boleh berisi huruf dan spasi (2-50 karakter).');
        return;
      }

      if (!validateAge(childAge)) {
        triggerError('Umur Anak tidak valid. Harap masukkan umur antara 1 hingga 18 tahun.');
        return;
      }

      // 2. Sanitization before processing
      const safeParentName = sanitizeInput(parentName, 50);
      const safeWaNumber = waNumber.replace(/\D/g, ''); // Keep digits only for phone
      const safeChildName = sanitizeInput(childName, 50);
      const safeChildAge = sanitizeInput(childAge, 2);
      const safeServiceType = sanitizeInput(serviceType, 20);
      const safeSubProgram = sanitizeInput(subProgram, 50);
      const safeConsultationText = sanitizeInput(consultationText, 500);

      let formattedMessage = '';

      if (safeServiceType === 'konsultasi') {
        formattedMessage = `Halo Ibu Nurhayati, saya *${safeParentName}* ingin berkonsultasi mengenai Bimbel/TPQ Nur'sadiyah.\n\nBerikut data kami:\n- Nama Anak: ${safeChildName}\n- Umur Anak: ${safeChildAge} tahun\n- Topik Tanya: ${safeConsultationText || 'Umum'}\n\nMohon info selengkapnya ya Ibu Nurhayati. Terima kasih!`;
      } else {
        const selectedProgram = safeServiceType === 'bimbel' ? `Bimbel - ${safeSubProgram}` : `TPQ - ${safeSubProgram}`;
        formattedMessage = `Halo Ibu Nurhayati, saya *${safeParentName}* ingin mendaftarkan anak saya untuk program *${selectedProgram}* di Bimbel/TPQ Nur'sadiyah.\n\nBerikut data pendaftaran kami:\n- Nama Anak: ${safeChildName}\n- Umur Anak: ${safeChildAge} tahun\n- Program Pilihan: ${selectedProgram}\n- Nomor WhatsApp: ${safeWaNumber}\n\nMohon informasi langkah pendaftaran selanjutnya ya Ibu Nurhayati. Terima kasih!`;
      }

      const encodedMessage = encodeURIComponent(formattedMessage);
      const waUrl = `https://wa.me/6281295989582?text=${encodedMessage}`;
      
      setRedirectUrl(waUrl);
      setShowModal(true);
      
      const timer = setTimeout(() => {
        window.open(waUrl, '_blank');
      }, 3500);

      return () => clearTimeout(timer);
    } catch (err: any) {
      logger.error(err, 'REGISTRATION_SUBMIT_ERROR');
      triggerError('Terjadi kesalahan saat memproses pendaftaran. Silakan coba kembali beberapa saat lagi.');
    }
  };

  return (
    <section id="pendaftaran" className={styles.registrationSection}>
      <div className="container">
        <div className={styles.layout}>
          
          <div className={styles.formContainer}>
            <div className={styles.header}>
              <span className={styles.label}>Pendaftaran & Konsultasi</span>
              <h2 className={styles.title}>Hubungi Kami</h2>
              <p className={styles.subtitle}>Isi data di bawah untuk terhubung langsung ke WhatsApp Ibu Nurhayati</p>
            </div>

            <form onSubmit={handleSubmit} className={styles.form}>
              {error && (
                <div ref={errorRef} className={styles.errorMessage}>
                  {error}
                </div>
              )}
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label htmlFor="parentName">Nama Lengkap Orang Tua</label>
                  <input 
                    type="text" 
                    id="parentName" 
                    value={parentName} 
                    onChange={(e) => setParentName(e.target.value)}
                    required 
                    placeholder="Contoh: Ibu Ratna"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="whatsapp">Nomor WhatsApp</label>
                  <input 
                    type="tel" 
                    id="whatsapp" 
                    value={waNumber} 
                    onChange={(e) => setWaNumber(e.target.value)}
                    required 
                    placeholder="Contoh: 081234567890"
                  />
                </div>
              </div>

              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label htmlFor="childName">Nama Anak</label>
                  <input 
                    type="text" 
                    id="childName" 
                    value={childName} 
                    onChange={(e) => setChildName(e.target.value)}
                    required 
                    placeholder="Nama lengkap anak"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="childAge">Umur Anak (Tahun)</label>
                  <input 
                    type="number" 
                    id="childAge" 
                    value={childAge} 
                    onChange={(e) => setChildAge(e.target.value)}
                    required 
                    min="2"
                    max="16"
                    placeholder="Contoh: 6"
                  />
                </div>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="serviceType">Tujuan Menghubungi</label>
                <select 
                  id="serviceType" 
                  value={serviceType} 
                  onChange={handleServiceTypeChange}
                  required
                >
                  <option value="" disabled>Pilih tujuan Anda</option>
                  <option value="konsultasi">Konsultasi / Tanya-tanya Dulu</option>
                  <option value="bimbel">Daftar Bimbel</option>
                  <option value="tpq">Daftar TPQ</option>
                </select>
              </div>

              {serviceType === 'bimbel' && (
                <div className={styles.formGroup}>
                  <label htmlFor="subProgram">Pilih Tingkat Bimbel</label>
                  <select 
                    id="subProgram" 
                    value={subProgram} 
                    onChange={(e) => setSubProgram(e.target.value)}
                    required
                  >
                    <option value="" disabled>Pilih tingkat kelas</option>
                    {bimbelPrograms.map((p) => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                </div>
              )}

              {serviceType === 'tpq' && (
                <div className={styles.formGroup}>
                  <label htmlFor="subProgram">Pilih Tingkat TPQ</label>
                  <select 
                    id="subProgram" 
                    value={subProgram} 
                    onChange={(e) => setSubProgram(e.target.value)}
                    required
                  >
                    <option value="" disabled>Pilih tingkatan belajar</option>
                    {tpqPrograms.map((p) => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                </div>
              )}

              {serviceType === 'konsultasi' && (
                <div className={styles.formGroup}>
                  <label htmlFor="consultationText">Hal yang ingin ditanyakan (Opsional)</label>
                  <textarea 
                    id="consultationText" 
                    value={consultationText} 
                    onChange={(e) => setConsultationText(e.target.value)}
                    placeholder="Tuliskan pertanyaan Anda di sini..."
                    rows={3}
                    style={{
                      width: '100%',
                      padding: '1rem',
                      borderRadius: '8px',
                      border: '1px solid #E5E7EB',
                      borderBottom: '3px solid #E5E7EB',
                      fontFamily: 'inherit',
                      fontSize: '1rem',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>
              )}

              {serviceType && serviceType !== 'konsultasi' && subProgram && (
                <div className={styles.dynamicInfo}>
                  <p>Program Terpilih: <strong>{serviceType.toUpperCase()} - {subProgram}</strong></p>
                  <p className={styles.dynamicNote}>
                    {serviceType === 'bimbel' 
                      ? 'Jadwal Bimbel: Senin, Selasa, Rabu, Jumat (08.00 - 11.00 WIB)' 
                      : 'Jadwal TPQ: Senin - Jumat (Siang - 16.00 WIB)'}
                  </p>
                </div>
              )}

              <button type="submit" className={styles.submitBtn}>
                <MessageCircle size={20} style={{ marginRight: '8px', verticalAlign: 'middle' }} /> Kirim via WhatsApp
              </button>
            </form>
          </div>

          <div className={styles.infoContainer}>
            <div className={styles.infoCardsWrapper}>
              <div className={styles.infoCard}>
                <h4>Bimbel (Reguler)</h4>
                <p>Senin, Selasa, Rabu, Jumat</p>
                <p className={styles.timeBadge}>08.00 – 11.00 WIB</p>
              </div>
              
              <div className={styles.infoCard}>
                <h4>TPQ</h4>
                <p>Senin – Jumat</p>
                <p className={styles.timeBadge}>Siang – 16.00 WIB</p>
              </div>
              
              <div className={styles.priceCard}>
                <h4>Info Biaya</h4>
                <ul>
                  <li><strong>Bimbel:</strong> Rp200.000 / bulan</li>
                  <li><strong>TPQ:</strong> Rp35.000 / bulan</li>
                </ul>
              </div>
            </div>
          </div>

        </div>
      </div>

      {showModal && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalContent}>
            <div className={styles.modalIcon}>
              <CheckCircle2 size={40} />
            </div>
            <h3>Form Terkirim!</h3>
            <p className={styles.modalText}>
              Pendaftaran sedang diproses. Anda akan dialihkan secara otomatis ke WhatsApp Ibu Nurhayati dalam 3 detik...
            </p>
            <div className={styles.modalAlert}>
              💡 <strong>Langkah Penting:</strong> Setelah WhatsApp terbuka, pastikan Anda menekan tombol <strong>Kirim (Send)</strong> di aplikasi WhatsApp Anda untuk mengirim data pendaftaran.
            </div>
            <div className={styles.modalButtons}>
              <a 
                href={redirectUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className={styles.modalPrimaryBtn}
                onClick={() => setShowModal(false)}
              >
                Hubungi via WhatsApp Sekarang
              </a>
              <button 
                onClick={() => setShowModal(false)} 
                className={styles.modalSecondaryBtn}
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default RegistrationForm;
