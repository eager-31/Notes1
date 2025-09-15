// src/controllers/tenant.controller.ts

import { Request, Response } from 'express';
import { prisma } from '../services/prisma';

export const upgradeTenantPlan = async (req: Request, res: Response) => {
  const { tenantId, role } = req.user!; // Get data from token
  const { slug } = req.params;

  // ** AUTHORIZATION CHECK **
  // Only allow Admins to perform this action
  if (role !== 'ADMIN') {
    return res.status(403).json({ message: 'Forbidden: Only admins can upgrade plans.' });
  }
  
  // Find the tenant by its slug to make sure the admin is upgrading their own tenant
  const tenantToUpgrade = await prisma.tenant.findUnique({ where: { slug: slug } });
  
  if (!tenantToUpgrade || tenantToUpgrade.id !== tenantId) {
    return res.status(403).json({ message: "Forbidden: You cannot upgrade another tenant's plan." });
  }

  // Update the tenant's plan from FREE to PRO
  await prisma.tenant.update({
    where: {
      id: tenantId,
    },
    data: {
      plan: 'PRO',
    },
  });

  res.status(200).json({ message: 'Plan upgraded to PRO successfully!' });
};