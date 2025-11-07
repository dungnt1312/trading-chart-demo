# Quick Start Guide - Bitcoin Chart Demo

Demo ứng dụng hiển thị biểu đồ Bitcoin với **TradingView Lightweight Charts** (miễn phí, mã nguồn mở).

## Cài đặt và Chạy

### 1. Cài đặt Backend

```bash
cd backend
npm install
```

### 2. Cài đặt Frontend

```bash
cd frontend
npm install
```

### 3. Chạy Backend Server

```bash
cd backend
npm start
```

Backend sẽ chạy tại: **http://localhost:5000**

### 4. Chạy Frontend (Terminal mới)

```bash
cd frontend
npm start
```

Frontend sẽ tự động mở tại: **http://localhost:3000**

## Features

✅ **Biểu đồ Candlestick** - Hiển thị nến Nhật với màu xanh/đỏ
✅ **Multiple Cryptocurrencies** - BTC, ETH, BNB, SOL
✅ **Multiple Timeframes** - 1m, 5m, 15m, 30m, 1h, 4h, 1D
✅ **Real-time Price** - Cập nhật giá mỗi 10 giây
✅ **Price Change %** - Hiển thị % thay đổi giá
✅ **Dark Theme** - Giao diện tối chuyên nghiệp
✅ **Responsive** - Tự động điều chỉnh kích thước

## API Endpoints

Backend cung cấp:

- `GET /api/config` - Cấu hình chart
- `GET /api/symbols?symbol=BTCUSDT` - Thông tin symbol
- `GET /api/history` - Dữ liệu OHLCV lịch sử
- `GET /api/price?symbol=BTCUSDT` - Giá hiện tại
- `GET /health` - Health check

## Dữ liệu

Dữ liệu realtime được lấy từ **Binance API** (miễn phí, không cần API key).

## Troubleshooting

### Lỗi "Cannot connect to backend"

Đảm bảo backend đang chạy tại port 5000:
```bash
cd backend
npm start
```

### Lỗi "CORS"

Backend đã cấu hình CORS. Nếu vẫn lỗi, restart cả backend và frontend.

### Chart không hiển thị

1. Kiểm tra console log (F12)
2. Kiểm tra backend có đang chạy không
3. Thử refresh trang (Ctrl+R)

## So sánh với TradingView Charting Library

| Feature | Lightweight Charts ✅ | Charting Library |
|---------|---------------------|------------------|
| License | Apache 2.0 (Free) | Proprietary |
| Setup | Dễ (npm install) | Phức tạp (cần đăng ký) |
| Kích thước | ~50KB | ~1.5MB |
| Features | Cơ bản | Đầy đủ (indicators, tools) |
| Customization | Tốt | Rất tốt |
| Performance | Rất nhanh | Nhanh |

## Next Steps

- Thêm WebSocket cho realtime updates
- Thêm volume chart
- Thêm indicators (MA, RSI, MACD)
- Thêm nhiều cryptocurrencies
- Deploy lên production

## Tech Stack

- **Frontend**: React 18, Lightweight Charts 4.1
- **Backend**: Node.js, Express, Axios
- **Data Source**: Binance API
