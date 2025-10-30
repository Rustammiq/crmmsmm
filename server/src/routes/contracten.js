import express from 'express';
import {
  getAllContracten,
  getContractById,
  createContract,
  updateContract,
  deleteContract
} from '../controllers/contractenController.js';

const router = express.Router();

router.get('/', getAllContracten);
router.get('/:id', getContractById);
router.post('/', createContract);
router.put('/:id', updateContract);
router.delete('/:id', deleteContract);

export default router;

