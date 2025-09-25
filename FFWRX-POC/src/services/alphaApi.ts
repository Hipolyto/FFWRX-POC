import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export interface OHLCV {
  timestamp: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export const alphaApi = createApi({
  reducerPath: 'alphaApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://www.alphavantage.co' }),
  endpoints: (builder) => ({
    getIntraday: builder.query<OHLCV[], { symbol: string; interval: '1min' | '5min' | '15min' | '30min' | '60min' }>(
      {
        query: ({ symbol, interval }) => {
          const apiKey = import.meta.env.VITE_ALPHA_VANTAGE_KEY as string | undefined;
          const params = new URLSearchParams({
            function: 'TIME_SERIES_INTRADAY',
            symbol,
            interval,
            apikey: apiKey || '',
            outputsize: 'compact',
          });
          return `/query?${params.toString()}`;
        },
        transformResponse: (response: any): OHLCV[] => {
          if (!response) return [];
          const seriesKey = Object.keys(response).find((k) => k.startsWith('Time Series'));
          const series = seriesKey ? response[seriesKey] : undefined;
          if (!series || typeof series !== 'object') return [];
          const rows: OHLCV[] = Object.entries(series).map(([ts, v]: [string, any]) => ({
            timestamp: new Date(ts).toISOString(),
            open: parseFloat(v['1. open']),
            high: parseFloat(v['2. high']),
            low: parseFloat(v['3. low']),
            close: parseFloat(v['4. close']),
            volume: parseFloat(v['5. volume']),
          }));
          rows.sort((a, b) => (a.timestamp < b.timestamp ? 1 : -1));
          return rows.slice(0, 50);
        },
      }
    ),
  }),
});

export const { useGetIntradayQuery } = alphaApi;
