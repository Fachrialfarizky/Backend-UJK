const SiswaModel = require('../models/SiswaModel');

const REQUIRED_FIELDS = [
  { key: 'kode_siswa', label: 'Kode Siswa' },
  { key: 'nama_siswa', label: 'Nama Siswa' },
  { key: 'alamat_siswa', label: 'Alamat Siswa' },
  { key: 'tgl_siswa', label: 'Tanggal Siswa' },
  { key: 'jurusan_siswa', label: 'Jurusan Siswa' },
];

/**
 * Validasi payload data siswa sebelum diproses ke database.
 */
function validateSiswaPayload(body, { requireKode = true } = {}) {
  const errors = [];

  for (const field of REQUIRED_FIELDS) {
    if (!requireKode && field.key === 'kode_siswa') continue;
    const value = body?.[field.key];
    if (typeof value !== 'string' || value.trim() === '') {
      errors.push(`${field.label} wajib diisi.`);
    }
  }

  if (body?.tgl_siswa && !/^\d{4}-\d{2}-\d{2}$/.test(String(body.tgl_siswa).trim())) {
    errors.push('Format Tanggal Siswa harus YYYY-MM-DD.');
  }

  return errors;
}

/**
 * Controller OOP untuk menangani request & response endpoint Data Siswa.
 */
class SiswaController {
  constructor(siswaModel = new SiswaModel()) {
    this.siswaModel = siswaModel;
  }

  getAll = async (req, res, next) => {
    try {
      const search = req.query.search || '';
      const data = await this.siswaModel.findAll(search);
      res.json({
        success: true,
        message: 'Data siswa berhasil diambil.',
        data,
      });
    } catch (error) {
      next(error);
    }
  };

  getByKode = async (req, res, next) => {
    try {
      const { kode } = req.params;
      const siswa = await this.siswaModel.findByKode(kode);

      if (!siswa) {
        return res.status(404).json({
          success: false,
          message: `Siswa dengan kode '${kode}' tidak ditemukan.`,
        });
      }

      res.json({
        success: true,
        message: 'Detail siswa berhasil diambil.',
        data: siswa,
      });
    } catch (error) {
      next(error);
    }
  };

  create = async (req, res, next) => {
    try {
      const errors = validateSiswaPayload(req.body, { requireKode: true });
      if (errors.length > 0) {
        return res.status(400).json({
          success: false,
          message: errors.join(' '),
          errors,
        });
      }

      const payload = {
        kode_siswa: req.body.kode_siswa.trim(),
        nama_siswa: req.body.nama_siswa.trim(),
        alamat_siswa: req.body.alamat_siswa.trim(),
        tgl_siswa: req.body.tgl_siswa.trim(),
        jurusan_siswa: req.body.jurusan_siswa.trim(),
      };

      const existing = await this.siswaModel.findByKode(payload.kode_siswa);
      if (existing) {
        return res.status(409).json({
          success: false,
          message: `Kode Siswa '${payload.kode_siswa}' sudah terdaftar.`,
        });
      }

      const created = await this.siswaModel.create(payload);
      res.status(201).json({
        success: true,
        message: 'Data siswa berhasil ditambahkan.',
        data: created,
      });
    } catch (error) {
      next(error);
    }
  };

  update = async (req, res, next) => {
    try {
      const { kode } = req.params;
      const errors = validateSiswaPayload(req.body, { requireKode: false });
      if (errors.length > 0) {
        return res.status(400).json({
          success: false,
          message: errors.join(' '),
          errors,
        });
      }

      const payload = {
        nama_siswa: req.body.nama_siswa.trim(),
        alamat_siswa: req.body.alamat_siswa.trim(),
        tgl_siswa: req.body.tgl_siswa.trim(),
        jurusan_siswa: req.body.jurusan_siswa.trim(),
      };

      const updated = await this.siswaModel.update(kode, payload);
      if (!updated) {
        return res.status(404).json({
          success: false,
          message: `Siswa dengan kode '${kode}' tidak ditemukan.`,
        });
      }

      res.json({
        success: true,
        message: 'Data siswa berhasil diperbarui.',
        data: updated,
      });
    } catch (error) {
      next(error);
    }
  };

  remove = async (req, res, next) => {
    try {
      const { kode } = req.params;
      const deleted = await this.siswaModel.delete(kode);

      if (!deleted) {
        return res.status(404).json({
          success: false,
          message: `Siswa dengan kode '${kode}' tidak ditemukan.`,
        });
      }

      res.json({
        success: true,
        message: 'Data siswa berhasil dihapus.',
      });
    } catch (error) {
      next(error);
    }
  };
}

module.exports = SiswaController;
