import React, { useState } from 'react';
import './App.css';
import LightweightChart from './components/LightweightChart';

function App() {
  const [symbol, setSymbol] = useState('BTCUSDT');
  const [interval, setInterval] = useState('1h');

  return (
    <div className="App">
      <header className="App-header">
        <h1>Bitcoin Chart Demo</h1>
        <div className="controls">
          <select
            value={symbol}
            onChange={(e) => setSymbol(e.target.value)}
            className="control-select"
          >
            <option value="BTCUSDT">BTC/USDT</option>
            <option value="ETHUSDT">ETH/USDT</option>
            <option value="BNBUSDT">BNB/USDT</option>
            <option value="SOLUSDT">SOL/USDT</option>
          </select>
          <select
            value={interval}
            onChange={(e) => setInterval(e.target.value)}
            className="control-select"
          >
            <option value="1m">1m</option>
            <option value="5m">5m</option>
            <option value="15m">15m</option>
            <option value="30m">30m</option>
            <option value="1h">1h</option>
            <option value="4h">4h</option>
            <option value="1d">1D</option>
          </select>
        </div>
      </header>
      <div className="chart-container">
        <LightweightChart symbol={symbol} interval={interval} />
      </div>
    </div>
  );
}

export default App;
