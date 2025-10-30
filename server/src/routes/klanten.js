import express from 'express';
import {
  getAllKlanten,
  getKlantById,
  createKlant,
  updateKlant,
  deleteKlant
} from '../controllers/klantenController.js';

const router = express.Router();

router.get('/', getAllKlanten);
router.get('/:id', getKlantById);
router.post('/', createKlant);
router.put('/:id', updateKlant);
router.delete('/:id', deleteKlant);

export default router;

