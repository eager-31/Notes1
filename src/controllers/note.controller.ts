// src/controllers/note.controller.ts

import { Request, Response } from 'express';
import { prisma } from '../services/prisma';

// Get all notes for the logged-in user's tenant
export const getAllNotes = async (req: Request, res: Response) => {
  const { tenantId } = req.user!; // Get tenantId from the token (added by middleware)

  const notes = await prisma.note.findMany({
    where: {
      // *** THIS IS THE MOST IMPORTANT LINE FOR DATA ISOLATION ***
      tenantId: tenantId, 
    },
    orderBy: {
      createdAt: 'desc',
    },
  });

  res.json(notes);
};

// Create a new note for the logged-in user's tenant
export const createNote = async (req: Request, res: Response) => {
  const { tenantId } = req.user!;
  const { title, content } = req.body;

  // Subscription Gating Logic
  const tenant = await prisma.tenant.findUnique({ where: { id: tenantId } });
  if (tenant?.plan === 'FREE') {
    const noteCount = await prisma.note.count({ where: { tenantId: tenantId } });
    if (noteCount >= 3) {
      return res.status(403).json({ message: 'Upgrade to Pro to create more notes.' });
    }
  }

  const note = await prisma.note.create({
    data: {
      title,
      content,
      tenantId: tenantId, // Ensure the note is tied to the correct tenant
    },
  });

  res.status(201).json(note);
};

// Delete a note, ensuring it belongs to the user's tenant
export const deleteNote = async (req: Request, res: Response) => {
  const { tenantId } = req.user!;
  const { id } = req.params;

  // First, check if the note exists AND belongs to the tenant
  const note = await prisma.note.findFirst({
    where: {
      id: id,
      tenantId: tenantId, // Security check!
    },
  });

  if (!note) {
    return res.status(404).json({ message: 'Note not found or you do not have permission.' });
  }

  // If it exists, delete it
  await prisma.note.delete({
    where: {
      id: id,
    },
  });

  res.status(204).send(); // No Content
};