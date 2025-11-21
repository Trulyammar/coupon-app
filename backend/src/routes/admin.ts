import express from 'express';
import { exportData, importData } from '../controllers/adminController';

const router = express.Router();

router.get('/export', exportData);
router.post('/import', importData);

export default router;
