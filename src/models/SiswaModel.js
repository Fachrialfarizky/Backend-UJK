const { pool } = require('../config/database');

/**
 * Model OOP untuk mengelola operasi CRUD tabel `siswa` pada MySQL.
 */
class SiswaModel {
  constructor(dbPool = pool) {
    this.db = dbPool;
  }

  /**
   * Mengambil semua data siswa, opsional filter berdasarkan kata kunci pencarian.
   * @param {string} search
   * @returns {Promise<Array>}
   */
  async findAll(search = '') {
    const keyword = search.trim();
    if (keyword) {
      const likePattern = `%${keyword}%`;
      const [rows] = await this.db.query(
        `SELECT kode_siswa, nama_siswa, alamat_siswa,
                DATE_FORMAT(tgl_siswa, '%Y-%m-%d') AS tgl_siswa,
                jurusan_siswa, created_at, updated_at
         FROM siswa
         WHERE kode_siswa LIKE ?
            OR nama_siswa LIKE ?
            OR alamat_siswa LIKE ?
            OR jurusan_siswa LIKE ?
         ORDER BY created_at DESC, kode_siswa ASC`,
        [likePattern, likePattern, likePattern, likePattern]
      );
      return rows;
    }

    const [rows] = await this.db.query(
      `SELECT kode_siswa, nama_siswa, alamat_siswa,
              DATE_FORMAT(tgl_siswa, '%Y-%m-%d') AS tgl_siswa,
              jurusan_siswa, created_at, updated_at
       FROM siswa
       ORDER BY created_at DESC, kode_siswa ASC`
    );
    return rows;
  }

  /**
   * Mengambil satu data siswa berdasarkan kode_siswa.
   * @param {string} kodeSiswa
   * @returns {Promise<Object|null>}
   */
  async findByKode(kodeSiswa) {
    const [rows] = await this.db.query(
      `SELECT kode_siswa, nama_siswa, alamat_siswa,
              DATE_FORMAT(tgl_siswa, '%Y-%m-%d') AS tgl_siswa,
              jurusan_siswa, created_at, updated_at
       FROM siswa
       WHERE kode_siswa = ?`,
      [kodeSiswa]
    );
    return rows[0] || null;
  }

  /**
   * Menambahkan data siswa baru dengan transaksi (COMMIT / ROLLBACK).
   * @param {Object} data
   * @returns {Promise<Object>}
   */
  async create({ kode_siswa, nama_siswa, alamat_siswa, tgl_siswa, jurusan_siswa }) {
    const connection = await this.db.getConnection();
    try {
      await connection.beginTransaction();

      await connection.query(
        `INSERT INTO siswa (kode_siswa, nama_siswa, alamat_siswa, tgl_siswa, jurusan_siswa)
         VALUES (?, ?, ?, ?, ?)`,
        [kode_siswa, nama_siswa, alamat_siswa, tgl_siswa, jurusan_siswa]
      );

      await connection.commit();
      return await this.findByKode(kode_siswa);
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  }

  /**
   * Memperbarui data siswa berdasarkan kode_siswa.
   * @param {string} kodeSiswa
   * @param {Object} data
   * @returns {Promise<Object|null>}
   */
  async update(kodeSiswa, { nama_siswa, alamat_siswa, tgl_siswa, jurusan_siswa }) {
    const connection = await this.db.getConnection();
    try {
      await connection.beginTransaction();

      const [result] = await connection.query(
        `UPDATE siswa
         SET nama_siswa = ?,
             alamat_siswa = ?,
             tgl_siswa = ?,
             jurusan_siswa = ?
         WHERE kode_siswa = ?`,
        [nama_siswa, alamat_siswa, tgl_siswa, jurusan_siswa, kodeSiswa]
      );

      if (result.affectedRows === 0) {
        await connection.rollback();
        return null;
      }

      await connection.commit();
      return await this.findByKode(kodeSiswa);
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  }

  /**
   * Menghapus data siswa berdasarkan kode_siswa.
   * @param {string} kodeSiswa
   * @returns {Promise<boolean>}
   */
  async delete(kodeSiswa) {
    const connection = await this.db.getConnection();
    try {
      await connection.beginTransaction();

      const [result] = await connection.query(
        'DELETE FROM siswa WHERE kode_siswa = ?',
        [kodeSiswa]
      );

      if (result.affectedRows === 0) {
        await connection.rollback();
        return false;
      }

      await connection.commit();
      return true;
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  }
}

module.exports = SiswaModel;
