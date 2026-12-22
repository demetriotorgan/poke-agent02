import express from 'express'
import { iniciarServidorMCP } from '../controllers/controller.http.js';

const router = express.Router();

router.post('/mcp', iniciarServidorMCP);

export default router;