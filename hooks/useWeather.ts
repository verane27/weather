import { useState, useCallback } from 'react';
import { getCurrentWeather } from '../services/weatherApi';
import { WeatherData, UnitType } from '../types/weather';
import { useWeatherContext } from '../context/WeatherContext';

/**
 * Custom hook for fetching current weather
 */
export const useWeather = () => {
  const { state, setWeather, setLoading, setError, setLastCity } = useWeatherContext();
  const [localLoading, setLocalLoading] = useState(false);

  const fetchWeather = useCallback(
    async (city: string, unit: UnitType = 'metric'): Promise<WeatherData | null> => {
      try {
        setLoading(true);
        setLocalLoading(true);
        setError(null);

        const data = await getCurrentWeather(city, unit);

        setWeather(data);
        setLastCity(city);

        return data;
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Failed to fetch weather data';
        setError(errorMessage);
        console.error('useWeather error:', error);
        return null;
      } finally {
        setLoading(false);
        setLocalLoading(false);
      }
    },
    [setWeather, setLoading, setError, setLastCity]
  );

  return {
    weather: state.currentWeather,
    loading: state.loading || localLoading,
    error: state.error,
    fetchWeather,
  };
};
