import { Router } from 'express';
import { trackClick } from '../controllers/trackingController';

const router = Router();

router.post('/click', trackClick);

export default router;
