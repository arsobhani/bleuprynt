import express from 'express';
import { generateImage } from '../controllers/imageController.js';

const router = express.Router();

// POST /api/images/generate
router.post('/generate', generateImage);

export default router;