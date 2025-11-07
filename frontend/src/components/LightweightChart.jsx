import React, { useEffect, useRef, useState } from 'react';
import { createChart } from 'lightweight-charts';
import axios from 'axios';

const LightweightChart = ({ symbol = 'BTCUSDT', interval = '1h' }) => {
  const chartContainerRef = useRef();
  const chartRef = useRef();
  const candleSeriesRef = useRef();
  const [currentPrice, setCurrentPrice] = useState(null);
  const [priceChange, setPriceChange] = useState(0);

  useEffect(() => {
    if (!chartContainerRef.current) return;

    // Create chart
    const chart = createChart(chartContainerRef.current, {
      width: chartContainerRef.current.clientWidth,
      height: chartContainerRef.current.clientHeight,
      layout: {
        background: { color: '#131722' },
        textColor: '#d1d4dc',
      },
      grid: {
        vertLines: { color: '#1e222d' },
        horzLines: { color: '#1e222d' },
      },
      crosshair: {
        mode: 1,
      },
      rightPriceScale: {
        borderColor: '#2B2B43',
      },
      timeScale: {
        borderColor: '#2B2B43',
        timeVisible: true,
        secondsVisible: false,
      },
    });

    chartRef.current = chart;

    // Add candlestick series
    const candleSeries = chart.addCandlestickSeries({
      upColor: '#26a69a',
      downColor: '#ef5350',
      borderUpColor: '#26a69a',
      borderDownColor: '#ef5350',
      wickUpColor: '#26a69a',
      wickDownColor: '#ef5350',
    });

    candleSeriesRef.current = candleSeries;

    // Handle resize
    const handleResize = () => {
      if (chartContainerRef.current) {
        chart.applyOptions({
          width: chartContainerRef.current.clientWidth,
          height: chartContainerRef.current.clientHeight,
        });
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      chart.remove();
    };
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Map interval to resolution
        const intervalMap = {
          '1m': '1',
          '5m': '5',
          '15m': '15',
          '30m': '30',
          '1h': '60',
          '4h': '240',
          '1d': 'D',
        };

        const resolution = intervalMap[interval] || '60';
        const to = Math.floor(Date.now() / 1000);
        const from = to - (500 * 60 * 60); // 500 hours ago

        const response = await axios.get(
          `http://localhost:5000/api/history?symbol=${symbol}&resolution=${resolution}&from=${from}&to=${to}`
        );

        if (response.data.s === 'ok' && candleSeriesRef.current) {
          const data = response.data.t.map((time, index) => ({
            time: time,
            open: response.data.o[index],
            high: response.data.h[index],
            low: response.data.l[index],
            close: response.data.c[index],
          }));

          candleSeriesRef.current.setData(data);

          // Calculate price change
          if (data.length > 0) {
            const firstPrice = data[0].close;
            const lastPrice = data[data.length - 1].close;
            setCurrentPrice(lastPrice);
            setPriceChange(((lastPrice - firstPrice) / firstPrice) * 100);
          }

          // Fit content
          if (chartRef.current) {
            chartRef.current.timeScale().fitContent();
          }
        }
      } catch (error) {
        console.error('Error fetching chart data:', error);
      }
    };

    fetchData();

    // Update price every 10 seconds
    const priceInterval = setInterval(async () => {
      try {
        const response = await axios.get(
          `http://localhost:5000/api/price?symbol=${symbol}`
        );
        if (response.data.price) {
          setCurrentPrice(response.data.price);
        }
      } catch (error) {
        console.error('Error fetching current price:', error);
      }
    }, 10000);

    return () => clearInterval(priceInterval);
  }, [symbol, interval]);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      {currentPrice && (
        <div
          style={{
            position: 'absolute',
            top: '10px',
            left: '10px',
            zIndex: 1,
            background: 'rgba(19, 23, 34, 0.9)',
            padding: '10px 15px',
            borderRadius: '4px',
            color: '#d1d4dc',
          }}
        >
          <div style={{ fontSize: '14px', opacity: 0.7, marginBottom: '5px' }}>
            {symbol}
          </div>
          <div style={{ fontSize: '24px', fontWeight: 'bold' }}>
            ${currentPrice.toFixed(2)}
          </div>
          <div
            style={{
              fontSize: '14px',
              color: priceChange >= 0 ? '#26a69a' : '#ef5350',
              marginTop: '5px',
            }}
          >
            {priceChange >= 0 ? '+' : ''}
            {priceChange.toFixed(2)}%
          </div>
        </div>
      )}
      <div
        ref={chartContainerRef}
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  );
};

export default LightweightChart;
