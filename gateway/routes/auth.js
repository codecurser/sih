import express from 'express';
import jwt from 'jsonwebtoken';

const router = express.Router();

router.post('/login', (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) return res.status(400).json({ error: 'missing_credentials' });
  // Demo only. In production validate against DB/IdP.
  const secret = process.env.JWT_SECRET || 'dev_secret_change_me';
  const token = jwt.sign({ sub: username }, secret, { expiresIn: '2h' });
  res.json({ token });
});

export default router;
