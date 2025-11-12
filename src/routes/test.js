import { Router } from 'express';

const router = Router({ mergeParams: true });

router.get('/test', (req, res) => {
  return res.sendStatus(201);
});

export default router;
