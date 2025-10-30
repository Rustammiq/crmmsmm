import express from 'express';
import {
  getAllProducten,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
} from '../controllers/productenController.js';

const router = express.Router();

router.get('/', getAllProducten);
router.get('/:id', getProductById);
router.post('/', createProduct);
router.put('/:id', updateProduct);
router.delete('/:id', deleteProduct);

export default router;

