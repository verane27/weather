import { WeatherCondition } from '../types/weather';
import { getWeatherIconUrl } from '../services/supabase';

/**
 * Map OpenWeatherMap icon codes to Ionicons icon names
 * Used as fallback when Supabase images are not available
 */
export const getIconName = (iconCode: string): string => {
  // OWM icon codes: https://openweathermap.org/weather-conditions
  const iconMap: { [key: string]: string } = {
    // Clear
    '01d': 'sunny',
    '01n': 'moon',

    // Few clouds
    '02d': 'partly-sunny',
    '02n': 'cloudy-night',

    // Scattered clouds
    '03d': 'cloud',
    '03n': 'cloud',

    // Broken clouds
    '04d': 'cloudy',
    '04n': 'cloudy',

    // Shower rain
    '09d': 'rainy',
    '09n': 'rainy',

    // Rain
    '10d': 'rainy',
    '10n': 'rainy',

    // Thunderstorm
    '11d': 'thunderstorm',
    '11n': 'thunderstorm',

    // Snow
    '13d': 'snow',
    '13n': 'snow',

    // Mist/Fog
    '50d': 'cloudy',
    '50n': 'cloudy',
  };

  return iconMap[iconCode] || 'cloudy';
};

/**
 * Get Supabase URL for custom weather icon based on condition and time of day
 * Falls back to empty string if not available (component should use Ionicons as fallback)
 */
export const getSupabaseIconUrl = (condition: WeatherCondition, isDay: boolean): string => {
  try {
    return getWeatherIconUrl(condition, isDay);
  } catch (error) {
    console.warn('⚠️ Could not get Supabase icon URL, using fallback');
    return '';
  }
};

/**
 * Get appropriate icon name for a weather condition (used with Ionicons)
 */
export const getConditionIcon = (condition: WeatherCondition, isDay: boolean = true): string => {
  switch (condition) {
    case 'Clear':
      return isDay ? 'sunny' : 'moon';

    case 'Clouds':
      return isDay ? 'partly-sunny' : 'cloudy-night';

    case 'Rain':
      return 'rainy';

    case 'Drizzle':
      return 'rainy';

    case 'Thunderstorm':
      return 'thunderstorm';

    case 'Snow':
      return 'snow';

    case 'Mist':
    case 'Fog':
    case 'Haze':
      return 'cloudy';

    default:
      return 'cloudy';
  }
};

/**
 * Get icon for various weather stats
 */
export const getStatIcon = (stat: 'humidity' | 'wind' | 'feels-like' | 'visibility'): string => {
  const statIcons = {
    humidity: 'water',
    wind: 'speedometer',
    'feels-like': 'thermometer',
    visibility: 'eye',
  };

  return statIcons[stat] || 'information-circle';
};
