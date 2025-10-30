import express from 'express';
import {
  getAllFacturen,
  getFactuurById,
  createFactuur,
  updateFactuur,
  deleteFactuur
} from '../controllers/facturenController.js';

const router = express.Router();

router.get('/', getAllFacturen);
router.get('/:id', getFactuurById);
router.post('/', createFactuur);
router.put('/:id', updateFactuur);
router.delete('/:id', deleteFactuur);

export default router;

