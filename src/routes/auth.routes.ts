// src/routes/auth.routes.ts

import { Router } from 'express';
import { login } from '../controllers/auth.controller';

const router = Router();

// When a POST request is made to /api/auth/login, call the login function
router.post('/login', login);

export default router;