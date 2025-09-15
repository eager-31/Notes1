// src/controllers/auth.controller.ts

import { Request, Response } from 'express';
import { prisma } from '../services/prisma';
import { compare } from 'bcryptjs';
import jwt from 'jsonwebtoken';

export const login = async (req: Request, res: Response) => {
  try {
    const { email, tenantSlug } = req.body;

    if (!email || !tenantSlug) {
      return res.status(400).json({ message: 'Email and tenant slug are required' });
    }

    // Find the user, but only within the specified tenant
    const user = await prisma.user.findFirst({
      where: {
        email: email,
        tenant: {
          slug: tenantSlug,
        },
      },
    });

    if (!user) {
      return res.status(404).json({ message: 'User not found in this tenant' });
    }

    // Check if the password is correct
    const isPasswordValid = await compare(req.body.password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid password' });
    }

    // Create the JWT payload
    const payload = {
      userId: user.id,
      tenantId: user.tenantId,
      role: user.role,
    };

    // Sign the token
    const token = jwt.sign(payload, process.env.JWT_SECRET as string, {
      expiresIn: '1d', // Token expires in 1 day
    });

    res.status(200).json({ token });
  } catch (error) {
    res.status(500).json({ message: 'Something went wrong', error });
  }
};