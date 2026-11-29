import { Router } from 'express';
import { IntegrationController } from '../controllers/integration.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

// Protected route for file uploads
router.post('/upload', authenticate, IntegrationController.uploadFile);

// Public route for webhooks (Auth is handled by signature verification)
router.post('/webhook', IntegrationController.handleWebhook);

export default router;