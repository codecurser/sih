import express from 'express';

const router = express.Router();

const MOCK = {
  wheat: { price_per_kg_inr: 24, trend: 'stable' },
  rice: { price_per_kg_inr: 32, trend: 'up' },
  maize: { price_per_kg_inr: 18, trend: 'down' },
};

router.get('/', async (req, res) => {
  const crop = String(req.query.crop || 'wheat').toLowerCase();
  // TODO: replace MOCK_MARKET_API with real provider and API key
  const item = MOCK[crop] || { price_per_kg_inr: 25, trend: 'stable' };
  res.json({ crop, ...item, source: 'MOCK_MARKET_API' });
});

export default router;
