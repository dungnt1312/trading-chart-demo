import React, { useEffect, useRef } from 'react';
import Datafeed from '../services/datafeed';

function TVChartContainer() {
  const chartContainerRef = useRef();
  const tvWidgetRef = useRef(null);

  useEffect(() => {
    if (!chartContainerRef.current) return;

    const widgetOptions = {
      symbol: 'BTCUSDT',
      datafeed: Datafeed,
      interval: '60',
      container: chartContainerRef.current,
      library_path: '/charting_library/',
      locale: 'en',
      disabled_features: ['use_localstorage_for_settings'],
      enabled_features: ['study_templates'],
      charts_storage_url: 'https://saveload.tradingview.com',
      charts_storage_api_version: '1.1',
      client_id: 'tradingview.com',
      user_id: 'public_user_id',
      fullscreen: false,
      autosize: true,
      studies_overrides: {},
      theme: 'dark',
      overrides: {
        'mainSeriesProperties.candleStyle.upColor': '#26a69a',
        'mainSeriesProperties.candleStyle.downColor': '#ef5350',
        'mainSeriesProperties.candleStyle.borderUpColor': '#26a69a',
        'mainSeriesProperties.candleStyle.borderDownColor': '#ef5350',
        'mainSeriesProperties.candleStyle.wickUpColor': '#26a69a',
        'mainSeriesProperties.candleStyle.wickDownColor': '#ef5350',
      },
    };

    const loadTVWidget = () => {
      if (window.TradingView) {
        const tvWidget = new window.TradingView.widget(widgetOptions);
        tvWidgetRef.current = tvWidget;

        tvWidget.onChartReady(() => {
          console.log('Chart has loaded!');
        });
      } else {
        console.error('TradingView library not loaded');
      }
    };

    // Check if TradingView library is already loaded
    if (window.TradingView) {
      loadTVWidget();
    } else {
      // Wait for library to load
      const checkTradingView = setInterval(() => {
        if (window.TradingView) {
          clearInterval(checkTradingView);
          loadTVWidget();
        }
      }, 100);

      return () => clearInterval(checkTradingView);
    }

    return () => {
      if (tvWidgetRef.current !== null) {
        tvWidgetRef.current.remove();
        tvWidgetRef.current = null;
      }
    };
  }, []);

  return (
    <div
      ref={chartContainerRef}
      style={{ height: '100%', width: '100%' }}
    />
  );
}

export default TVChartContainer;
