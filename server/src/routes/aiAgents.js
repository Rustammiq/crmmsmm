import express from 'express';
import aiAgentsController from '../controllers/aiAgentsController.js';

const router = express.Router();

// GET /api/ai-agents - Get all AI agents
router.get('/', aiAgentsController.getAll);

// GET /api/ai-agents/:id - Get specific agent
router.get('/:id', aiAgentsController.getById);

// POST /api/ai-agents - Create new agent
router.post('/', aiAgentsController.create);

// PUT /api/ai-agents/:id - Update agent
router.put('/:id', aiAgentsController.update);

// DELETE /api/ai-agents/:id - Delete agent
router.delete('/:id', aiAgentsController.delete);

// POST /api/ai-agents/:id/chat - Chat with agent
router.post('/:id/chat', aiAgentsController.chat);

// POST /api/ai-agents/:id/process - Process task with agent
router.post('/:id/process', aiAgentsController.processTask);

export default router;

