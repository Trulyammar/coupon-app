import { Router } from 'express';
import { getAnalyticsSummary } from '../controllers/analyticsController';

const router = Router();

router.get('/', getAnalyticsSummary);

export default router;
