// src/routes/tenant.routes.ts

import { Router } from 'express';
import { upgradeTenantPlan } from '../controllers/tenant.controller';
import { authenticateToken } from '../middleware/auth.middleware';

const router = Router();

// This route must be protected
router.post('/:slug/upgrade', authenticateToken, upgradeTenantPlan);

export default router;