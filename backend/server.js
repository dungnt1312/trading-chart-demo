require('dotenv').config();
const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Cache để lưu dữ liệu tạm thời
const cache = {
  data: null,
  lastUpdate: null,
  ttl: 60000 // 1 phút
};

// Lấy dữ liệu OHLCV từ Binance
async function getBinanceKlines(symbol = 'BTCUSDT', interval = '1h', limit = 500) {
  try {
    const response = await axios.get('https://api.binance.com/api/v3/klines', {
      params: {
        symbol,
        interval,
        limit
      }
    });

    return response.data.map(candle => ({
      time: candle[0],
      open: parseFloat(candle[1]),
      high: parseFloat(candle[2]),
      low: parseFloat(candle[3]),
      close: parseFloat(candle[4]),
      volume: parseFloat(candle[5])
    }));
  } catch (error) {
    console.error('Error fetching Binance data:', error.message);
    throw error;
  }
}

// API Routes

// Get config
app.get('/api/config', (req, res) => {
  res.json({
    supported_resolutions: ['1', '5', '15', '30', '60', '240', 'D', 'W', 'M'],
    exchanges: [{
      value: 'Binance',
      name: 'Binance',
      desc: 'Binance Exchange'
    }],
    symbols_types: [{
      name: 'crypto',
      value: 'crypto'
    }]
  });
});

// Get symbol info
app.get('/api/symbols', (req, res) => {
  const symbol = req.query.symbol || 'BTCUSDT';

  res.json({
    name: symbol,
    ticker: symbol,
    description: `${symbol.replace('USDT', '')}/USDT`,
    type: 'crypto',
    session: '24x7',
    exchange: 'Binance',
    listed_exchange: 'Binance',
    timezone: 'UTC',
    format: 'price',
    pricescale: 100,
    minmov: 1,
    has_intraday: true,
    has_daily: true,
    has_weekly_and_monthly: true,
    supported_resolutions: ['1', '5', '15', '30', '60', '240', 'D', 'W', 'M'],
    intraday_multipliers: ['1', '5', '15', '30', '60', '240'],
    data_status: 'streaming'
  });
});

// Get historical data
app.get('/api/history', async (req, res) => {
  try {
    const {
      symbol = 'BTCUSDT',
      resolution = '60',
      from,
      to
    } = req.query;

    // Map resolution to Binance interval
    const intervalMap = {
      '1': '1m',
      '5': '5m',
      '15': '15m',
      '30': '30m',
      '60': '1h',
      '240': '4h',
      'D': '1d',
      'W': '1w',
      'M': '1M'
    };

    const interval = intervalMap[resolution] || '1h';

    // Calculate limit based on time range
    const fromTime = parseInt(from) * 1000;
    const toTime = parseInt(to) * 1000;
    const limit = Math.min(Math.ceil((toTime - fromTime) / (60 * 60 * 1000)), 1000);

    const data = await getBinanceKlines(symbol, interval, limit);

    // Filter data by time range
    const filteredData = data.filter(candle => {
      const candleTime = candle.time / 1000;
      return candleTime >= from && candleTime <= to;
    });

    if (filteredData.length === 0) {
      return res.json({
        s: 'no_data',
        nextTime: to
      });
    }

    const response = {
      s: 'ok',
      t: filteredData.map(d => Math.floor(d.time / 1000)),
      o: filteredData.map(d => d.open),
      h: filteredData.map(d => d.high),
      l: filteredData.map(d => d.low),
      c: filteredData.map(d => d.close),
      v: filteredData.map(d => d.volume)
    };

    res.json(response);
  } catch (error) {
    console.error('Error in /api/history:', error);
    res.status(500).json({
      s: 'error',
      errmsg: error.message
    });
  }
});

// Get latest price
app.get('/api/price', async (req, res) => {
  try {
    const symbol = req.query.symbol || 'BTCUSDT';
    const response = await axios.get(`https://api.binance.com/api/v3/ticker/price`, {
      params: { symbol }
    });

    res.json({
      symbol: response.data.symbol,
      price: parseFloat(response.data.price),
      timestamp: Date.now()
    });
  } catch (error) {
    console.error('Error fetching price:', error);
    res.status(500).json({ error: error.message });
  }
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`🚀 Backend server running on http://localhost:${PORT}`);
  console.log(`📊 API endpoints:`);
  console.log(`   - GET /api/config`);
  console.log(`   - GET /api/symbols?symbol=BTCUSDT`);
  console.log(`   - GET /api/history?symbol=BTCUSDT&resolution=60&from=...&to=...`);
  console.log(`   - GET /api/price?symbol=BTCUSDT`);
});
