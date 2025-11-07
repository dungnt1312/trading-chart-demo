import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const configurationData = {
  supported_resolutions: ['1', '5', '15', '30', '60', '240', 'D', 'W', 'M'],
  exchanges: [
    {
      value: 'Binance',
      name: 'Binance',
      desc: 'Binance Exchange',
    },
  ],
  symbols_types: [
    {
      name: 'crypto',
      value: 'crypto',
    },
  ],
};

async function makeApiRequest(path) {
  try {
    const response = await axios.get(`${API_BASE_URL}${path}`);
    return response.data;
  } catch (error) {
    throw new Error(`Request error: ${error.message}`);
  }
}

const Datafeed = {
  onReady: (callback) => {
    console.log('[onReady]: Method call');
    setTimeout(() => callback(configurationData));
  },

  searchSymbols: async (
    userInput,
    exchange,
    symbolType,
    onResultReadyCallback,
  ) => {
    console.log('[searchSymbols]: Method call');
    const symbols = [
      {
        symbol: 'BTCUSDT',
        full_name: 'Binance:BTCUSDT',
        description: 'Bitcoin / Tether',
        exchange: 'Binance',
        type: 'crypto',
      },
      {
        symbol: 'ETHUSDT',
        full_name: 'Binance:ETHUSDT',
        description: 'Ethereum / Tether',
        exchange: 'Binance',
        type: 'crypto',
      },
    ];
    const filteredSymbols = symbols.filter((symbol) =>
      symbol.symbol.toLowerCase().includes(userInput.toLowerCase())
    );
    onResultReadyCallback(filteredSymbols);
  },

  resolveSymbol: async (
    symbolName,
    onSymbolResolvedCallback,
    onResolveErrorCallback,
    extension
  ) => {
    console.log('[resolveSymbol]: Method call', symbolName);
    try {
      const symbolInfo = await makeApiRequest(`/symbols?symbol=${symbolName}`);

      const symbolData = {
        ticker: symbolInfo.ticker || symbolName,
        name: symbolInfo.name || symbolName,
        description: symbolInfo.description || symbolName,
        type: symbolInfo.type || 'crypto',
        session: '24x7',
        timezone: 'Etc/UTC',
        exchange: symbolInfo.exchange || 'Binance',
        minmov: 1,
        pricescale: 100,
        has_intraday: true,
        has_no_volume: false,
        has_weekly_and_monthly: true,
        supported_resolutions: configurationData.supported_resolutions,
        volume_precision: 2,
        data_status: 'streaming',
      };

      console.log('[resolveSymbol]: Symbol resolved', symbolData);
      setTimeout(() => onSymbolResolvedCallback(symbolData), 0);
    } catch (error) {
      console.error('[resolveSymbol]: Error', error);
      onResolveErrorCallback('Symbol not found');
    }
  },

  getBars: async (
    symbolInfo,
    resolution,
    periodParams,
    onHistoryCallback,
    onErrorCallback,
  ) => {
    const { from, to, firstDataRequest } = periodParams;
    console.log('[getBars]: Method call', symbolInfo, resolution, from, to);

    try {
      const data = await makeApiRequest(
        `/history?symbol=${symbolInfo.ticker}&resolution=${resolution}&from=${from}&to=${to}`
      );

      if (data.s !== 'ok' && data.s !== 'no_data') {
        onHistoryCallback([], { noData: true });
        return;
      }

      if (data.s === 'no_data') {
        onHistoryCallback([], { noData: true });
        return;
      }

      const bars = [];
      for (let i = 0; i < data.t.length; i++) {
        bars.push({
          time: data.t[i] * 1000,
          low: data.l[i],
          high: data.h[i],
          open: data.o[i],
          close: data.c[i],
          volume: data.v[i],
        });
      }

      console.log(`[getBars]: returned ${bars.length} bar(s)`);
      onHistoryCallback(bars, { noData: false });
    } catch (error) {
      console.error('[getBars]: Get error', error);
      onErrorCallback(error);
    }
  },

  subscribeBars: (
    symbolInfo,
    resolution,
    onRealtimeCallback,
    subscriberUID,
    onResetCacheNeededCallback,
  ) => {
    console.log('[subscribeBars]: Method call with subscriberUID:', subscriberUID);
  },

  unsubscribeBars: (subscriberUID) => {
    console.log('[unsubscribeBars]: Method call with subscriberUID:', subscriberUID);
  },
};

export default Datafeed;
