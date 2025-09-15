// src/routes/note.routes.ts

import { Router } from 'express';
import { createNote, getAllNotes, deleteNote } from '../controllers/note.controller';
import { authenticateToken } from '../middleware/auth.middleware';

const router = Router();

// Apply the authentication middleware to all routes in this file
router.use(authenticateToken);

router.post('/', createNote);
router.get('/', getAllNotes);
router.delete('/:id', deleteNote);
// You can also add PUT for updates here if needed

export default router;