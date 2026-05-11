import { useState, useCallback } from 'react';
import { getForecast } from '../services/weatherApi';
import { ForecastDay, UnitType } from '../types/weather';
import { useWeatherContext } from '../context/WeatherContext';

/**
 * Custom hook for fetching weather forecast
 */
export const useForecast = () => {
  const { state, setForecast, setLoading, setError } = useWeatherContext();
  const [localLoading, setLocalLoading] = useState(false);

  const fetchForecast = useCallback(
    async (city: string, unit: UnitType = 'metric'): Promise<ForecastDay[] | null> => {
      try {
        setLoading(true);
        setLocalLoading(true);
        setError(null);

        const data = await getForecast(city, unit);

        setForecast(data);

        return data;
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Failed to fetch forecast data';
        setError(errorMessage);
        console.error('useForecast error:', error);
        return null;
      } finally {
        setLoading(false);
        setLocalLoading(false);
      }
    },
    [setForecast, setLoading, setError]
  );

  return {
    forecast: state.forecast,
    loading: state.loading || localLoading,
    error: state.error,
    fetchForecast,
  };
};
