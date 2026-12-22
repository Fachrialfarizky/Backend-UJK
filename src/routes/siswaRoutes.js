const express = require('express');
const SiswaController = require('../controllers/SiswaController');

const router = express.Router();
const siswaController = new SiswaController();

router.get('/', siswaController.getAll);
router.get('/:kode', siswaController.getByKode);
router.post('/', siswaController.create);
router.put('/:kode', siswaController.update);
router.delete('/:kode', siswaController.remove);

module.exports = router;
