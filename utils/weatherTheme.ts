import { WeatherCondition } from '../types/weather';

/**
 * Get gradient colors for a given weather condition and time of day
 * Returns an array of two color strings [startColor, endColor]
 */
export const getGradient = (condition: WeatherCondition, isDay: boolean): [string, string] => {
  switch (condition) {
    case 'Clear':
      if (isDay) {
        return ['#f7b733', '#fc4a1a']; // Warm orange (clear day)
      } else {
        return ['#0f0c29', '#302b63']; // Deep purple (clear night)
      }

    case 'Rain':
    case 'Drizzle':
      return ['#373B44', '#4286f4']; // Stormy blue

    case 'Clouds':
      return ['#757F9A', '#D7DDE8']; // Muted grey

    case 'Snow':
      return ['#e0eafc', '#cfdef3']; // Icy white-blue

    case 'Thunderstorm':
      return ['#200122', '#6f0000']; // Dark red

    case 'Mist':
    case 'Fog':
    case 'Haze':
      return ['#606c88', '#3f4c6b']; // Misty grey-blue

    default:
      return ['#1c92d2', '#f2fcfe']; // Default blue gradient
  }
};

/**
 * Get appropriate text color for contrast against the weather background
 * Returns a color string for text that will be readable on the gradient
 */
export const getThemeTextColor = (condition: WeatherCondition): string => {
  // Most gradients work well with white text
  // Only adjust for lighter backgrounds
  switch (condition) {
    case 'Snow':
    case 'Clouds':
      return '#2d2d44'; // Dark text for light backgrounds

    default:
      return '#ffffff'; // White text for most conditions
  }
};

/**
 * Get secondary text color (for less prominent text)
 */
export const getSecondaryTextColor = (condition: WeatherCondition): string => {
  switch (condition) {
    case 'Snow':
    case 'Clouds':
      return '#5a5a6b'; // Darker grey for light backgrounds

    default:
      return '#e0e0e0'; // Light grey for dark backgrounds
  }
};

/**
 * Get status bar style based on weather condition
 * Returns 'light' or 'dark' for StatusBar component
 */
export const getStatusBarStyle = (condition: WeatherCondition): 'light' | 'dark' => {
  switch (condition) {
    case 'Snow':
    case 'Clouds':
      return 'dark'; // Dark icons for light backgrounds

    default:
      return 'light'; // Light icons for dark backgrounds
  }
};
