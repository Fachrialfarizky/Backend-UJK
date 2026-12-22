-- ============================================================
-- Skema Database: Data Siswa (UJK BBPVP - Node.js & React)
-- ============================================================

CREATE DATABASE IF NOT EXISTS db_sekolah
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE db_sekolah;

-- 1. Tabel Utama: siswa
CREATE TABLE IF NOT EXISTS siswa (
  kode_siswa VARCHAR(20) NOT NULL,
  nama_siswa VARCHAR(100) NOT NULL,
  alamat_siswa TEXT NOT NULL,
  tgl_siswa DATE NOT NULL,
  jurusan_siswa VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (kode_siswa)
) ENGINE=InnoDB;

-- 2. Tabel Pendukung: log_aktivitas_siswa (untuk operasi relasional & trigger)
CREATE TABLE IF NOT EXISTS log_aktivitas_siswa (
  id_log INT AUTO_INCREMENT PRIMARY KEY,
  kode_siswa VARCHAR(20) NOT NULL,
  aksi VARCHAR(20) NOT NULL,
  keterangan VARCHAR(255) NOT NULL,
  waktu_aksi TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 3. Stored Procedure: mengambil seluruh data siswa
DROP PROCEDURE IF EXISTS sp_get_all_siswa;
DELIMITER //
CREATE PROCEDURE sp_get_all_siswa()
BEGIN
  SELECT
    kode_siswa,
    nama_siswa,
    alamat_siswa,
    DATE_FORMAT(tgl_siswa, '%Y-%m-%d') AS tgl_siswa,
    jurusan_siswa,
    created_at,
    updated_at
  FROM siswa
  ORDER BY created_at DESC, kode_siswa ASC;
END //
DELIMITER ;

-- 4. Stored Function: menghitung jumlah siswa per jurusan
DROP FUNCTION IF EXISTS fn_jumlah_siswa_jurusan;
DELIMITER //
CREATE FUNCTION fn_jumlah_siswa_jurusan(p_jurusan VARCHAR(100))
RETURNS INT
DETERMINISTIC
READS SQL DATA
BEGIN
  DECLARE v_total INT DEFAULT 0;
  SELECT COUNT(*) INTO v_total
  FROM siswa
  WHERE jurusan_siswa = p_jurusan;
  RETURN v_total;
END //
DELIMITER ;

-- 5. Trigger: mencatat otomatis ke log_aktivitas_siswa setelah INSERT siswa
DROP TRIGGER IF EXISTS trg_after_insert_siswa;
DELIMITER //
CREATE TRIGGER trg_after_insert_siswa
AFTER INSERT ON siswa
FOR EACH ROW
BEGIN
  INSERT INTO log_aktivitas_siswa (kode_siswa, aksi, keterangan)
  VALUES (
    NEW.kode_siswa,
    'INSERT',
    CONCAT('Menambahkan siswa baru: ', NEW.nama_siswa, ' (', NEW.jurusan_siswa, ')')
  );
END //
DELIMITER ;

-- 6. Contoh Transaksi (COMMIT / ROLLBACK) & Data Awal (Seed)
START TRANSACTION;

INSERT INTO siswa (kode_siswa, nama_siswa, alamat_siswa, tgl_siswa, jurusan_siswa)
VALUES
  ('SIS001', 'Ahmad Fauzi', 'Jl. Merdeka No. 10, Bandung', '2006-05-14', 'Rekayasa Perangkat Lunak'),
  ('SIS002', 'Siti Nurhaliza', 'Jl. Sudirman No. 25, Jakarta', '2006-08-22', 'Teknik Komputer dan Jaringan'),
  ('SIS003', 'Budi Santoso', 'Jl. Diponegoro No. 5, Surabaya', '2005-11-03', 'Multimedia')
ON DUPLICATE KEY UPDATE
  nama_siswa = VALUES(nama_siswa);

COMMIT;
