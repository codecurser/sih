import express from 'express';
import axios from 'axios';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const { lat, lon } = req.query;
    if (!lat || !lon) return res.status(400).json({ error: 'lat and lon required' });
    const apiKey = process.env.WEATHER_API_KEY;
    if (!apiKey) return res.status(500).json({ error: 'WEATHER_API_KEY not set' });
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;
    const { data } = await axios.get(url, { timeout: 8000 });
    const out = {
      temperature_c: data.main?.temp,
      humidity: data.main?.humidity,
      description: data.weather?.[0]?.description,
      wind_speed_ms: data.wind?.speed,
      location: data.name,
    };
    res.json(out);
  } catch (err) {
    res.status(502).json({ error: 'weather_fetch_failed' });
  }
});

export default router;
