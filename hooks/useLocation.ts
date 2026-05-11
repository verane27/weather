import { useState, useCallback } from 'react';
import * as Location from 'expo-location';
import { getWeatherByCoords } from '../services/weatherApi';
import { WeatherData, UnitType } from '../types/weather';
import { useWeatherContext } from '../context/WeatherContext';

interface LocationCoords {
  latitude: number;
  longitude: number;
}

/**
 * Custom hook for getting weather based on user's location
 */
export const useLocation = () => {
  const { setWeather, setLoading, setError, setLastCity } = useWeatherContext();
  const [localLoading, setLocalLoading] = useState(false);
  const [coords, setCoords] = useState<LocationCoords | null>(null);

  /**
   * Request location permissions
   */
  const requestPermissions = useCallback(async (): Promise<boolean> => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== 'granted') {
        setError('Location permission denied. Please enable location access in your device settings.');
        return false;
      }

      return true;
    } catch (error) {
      console.error('Error requesting location permissions:', error);
      setError('Failed to request location permissions');
      return false;
    }
  }, [setError]);

  /**
   * Get current location coordinates
   */
  const getCurrentLocation = useCallback(async (): Promise<LocationCoords | null> => {
    try {
      setLocalLoading(true);

      // Check if permissions are granted
      const { status } = await Location.getForegroundPermissionsAsync();

      if (status !== 'granted') {
        const permissionGranted = await requestPermissions();
        if (!permissionGranted) {
          return null;
        }
      }

      // Get current position
      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      const coordinates: LocationCoords = {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      };

      setCoords(coordinates);
      console.log('📍 Location obtained:', coordinates);

      return coordinates;
    } catch (error) {
      console.error('Error getting location:', error);
      setError('Failed to get your location. Please try again.');
      return null;
    } finally {
      setLocalLoading(false);
    }
  }, [requestPermissions, setError]);

  /**
   * Fetch weather for current location
   */
  const fetchWeatherForCurrentLocation = useCallback(
    async (unit: UnitType = 'metric'): Promise<WeatherData | null> => {
      try {
        setLoading(true);
        setLocalLoading(true);
        setError(null);

        // Get current location
        const location = await getCurrentLocation();

        if (!location) {
          throw new Error('Could not get current location');
        }

        // Fetch weather for coordinates
        const data = await getWeatherByCoords(location.latitude, location.longitude, unit);

        setWeather(data);
        setLastCity(data.city);

        console.log(`✅ Weather fetched for current location: ${data.city}`);

        return data;
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Failed to fetch weather for your location';
        setError(errorMessage);
        console.error('useLocation error:', error);
        return null;
      } finally {
        setLoading(false);
        setLocalLoading(false);
      }
    },
    [getCurrentLocation, setWeather, setLoading, setError, setLastCity]
  );

  return {
    coords,
    loading: localLoading,
    requestPermissions,
    getCurrentLocation,
    fetchWeatherForCurrentLocation,
  };
};
