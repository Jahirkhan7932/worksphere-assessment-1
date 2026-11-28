import { Router } from 'express';
import { OrganizationController } from '../controllers/organization.controller';

const router = Router();

router.get('/', OrganizationController.getAll);
router.post('/', OrganizationController.create);

export default router;