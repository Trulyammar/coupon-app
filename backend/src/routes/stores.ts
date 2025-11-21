import { Router } from 'express';
import { getStores, getStoreBySlug, createStore, updateStore, deleteStore } from '../controllers/storeController';

const router = Router();

router.get('/', getStores);
router.get('/:slug', getStoreBySlug);
router.post('/', createStore);
router.put('/:id', updateStore);
router.delete('/:id', deleteStore);

export default router;
