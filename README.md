# Bitcoin Chart Demo

Demo ứng dụng hiển thị biểu đồ Bitcoin realtime sử dụng **TradingView Lightweight Charts** (mã nguồn mở, miễn phí), React.js frontend và Node.js backend.

> 📖 **[Xem QUICK_START.md để bắt đầu nhanh](./QUICK_START.md)**

## Cấu trúc Project

```
crypto-chart/
├── backend/              # Node.js backend server
│   ├── server.js        # Express server với API endpoints
│   ├── package.json     # Backend dependencies
│   └── .env            # Environment variables
└── frontend/            # React.js frontend
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── LightweightChart.jsx  # Main chart component
    │   │   └── TVChartContainer.jsx  # (Optional) TradingView pro version
    │   ├── services/
    │   │   └── datafeed.js          # TradingView datafeed (optional)
    │   ├── App.js
    │   ├── App.css
    │   ├── index.js
    │   └── index.css
    └── package.json
```

## Yêu cầu

- Node.js >= 14.x
- npm hoặc yarn

**Không cần license!** Sử dụng TradingView Lightweight Charts - mã nguồn mở, miễn phí hoàn toàn.

## Cài đặt Dependencies

### Backend

```bash
cd backend
npm install
```

### Frontend

```bash
cd frontend
npm install
```

## Chạy ứng dụng

### 1. Start Backend Server

```bash
cd backend
npm start
```

Backend sẽ chạy tại: http://localhost:5000

Hoặc sử dụng nodemon cho development:
```bash
npm run dev
```

### 2. Start Frontend

```bash
cd frontend
npm start
```

Frontend sẽ chạy tại: http://localhost:3000

## API Endpoints

Backend cung cấp các endpoints sau:

- `GET /api/config` - Cấu hình TradingView
- `GET /api/symbols?symbol=BTCUSDT` - Thông tin symbol
- `GET /api/history?symbol=BTCUSDT&resolution=60&from=...&to=...` - Dữ liệu lịch sử OHLCV
- `GET /api/price?symbol=BTCUSDT` - Giá hiện tại
- `GET /health` - Health check

## Features

- ✅ **Biểu đồ Candlestick** realtime với dữ liệu từ Binance
- ✅ **Multiple Cryptocurrencies** - BTC, ETH, BNB, SOL (có thể thêm nhiều hơn)
- ✅ **Multiple Timeframes** - 1m, 5m, 15m, 30m, 1h, 4h, 1D
- ✅ **Real-time Price Updates** - Cập nhật giá mỗi 10 giây
- ✅ **Price Change %** - Hiển thị % thay đổi giá trong timeframe
- ✅ **Dark Theme** - Giao diện tối chuyên nghiệp
- ✅ **Responsive** - Tự động điều chỉnh kích thước
- ✅ **Free & Open Source** - Không cần license, không giới hạn

## Cấu hình

### Backend (.env)

```env
PORT=5000
NODE_ENV=development
```

### Thay đổi symbol và timeframe

Sử dụng dropdown menu trên header để chọn:
- **Symbol**: BTC/USDT, ETH/USDT, BNB/USDT, SOL/USDT
- **Timeframe**: 1m, 5m, 15m, 30m, 1h, 4h, 1D

## Lưu ý

1. **Open Source**: Sử dụng TradingView Lightweight Charts - hoàn toàn miễn phí, không cần đăng ký hay license.

2. **CORS**: Backend đã cấu hình CORS cho phép frontend kết nối. Trong production, nên giới hạn origins cụ thể.

3. **Rate Limiting**: Binance API có rate limits. Trong production nên implement caching và rate limiting.

4. **Price Updates**: Giá được cập nhật mỗi 10 giây. Để có realtime updates nhanh hơn, cần implement WebSocket connection với Binance.

## Mở rộng

### Thêm WebSocket cho realtime updates

Thêm vào `backend/server.js`:

```javascript
const WebSocket = require('ws');
const wss = new WebSocket.Server({ port: 8080 });

// Kết nối với Binance WebSocket
const binanceWs = new WebSocket('wss://stream.binance.com:9443/ws/btcusdt@kline_1m');

binanceWs.on('message', (data) => {
  // Broadcast to all connected clients
  wss.clients.forEach(client => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(data);
    }
  });
});
```

### Thêm symbols khác

Cập nhật `frontend/src/services/datafeed.js` trong method `searchSymbols`:

```javascript
const symbols = [
  { symbol: 'BTCUSDT', description: 'Bitcoin / Tether', ... },
  { symbol: 'ETHUSDT', description: 'Ethereum / Tether', ... },
  { symbol: 'BNBUSDT', description: 'Binance Coin / Tether', ... },
  // Thêm symbols khác...
];
```

## Troubleshooting

### Lỗi "Cannot connect to backend"

Đảm bảo backend đang chạy tại port 5000:
```bash
cd backend
npm start
```

### Lỗi CORS

Backend đã cấu hình CORS. Nếu vẫn lỗi, restart cả backend và frontend.

### Chart không hiển thị

1. Kiểm tra console log (F12)
2. Kiểm tra backend có đang chạy không
3. Đảm bảo đã cài đặt dependencies: `npm install`
4. Thử refresh trang (Ctrl+R)

### WebSocket connection failed

Lỗi này là từ React dev server, không ảnh hưởng tới ứng dụng. Bạn có thể bỏ qua.

## License

MIT
