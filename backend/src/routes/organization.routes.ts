import { Router } from 'express';
import { OrganizationController } from '../controllers/organization.controller';
import { authenticate, authorizeRole } from '../middleware/auth.middleware';

const router = Router();

router.get('/', authenticate, OrganizationController.getAll);
// Add this route
router.post('/notify', authenticate, OrganizationController.testNotification);

// ONLY platform_admin and org_owner can create
router.post(
  '/', 
  authenticate, 
  authorizeRole(['platform_admin', 'org_owner']), 
  OrganizationController.create
);

export default router;