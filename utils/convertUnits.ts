import { UnitType } from '../types/weather';

/**
 * Convert Celsius to Fahrenheit
 * @param celsius - Temperature in Celsius
 * @returns Temperature in Fahrenheit
 */
export const celsiusToFahrenheit = (celsius: number): number => {
  return Math.round((celsius * 9) / 5 + 32);
};

/**
 * Convert Fahrenheit to Celsius
 * @param fahrenheit - Temperature in Fahrenheit
 * @returns Temperature in Celsius
 */
export const fahrenheitToCelsius = (fahrenheit: number): number => {
  return Math.round(((fahrenheit - 32) * 5) / 9);
};

/**
 * Format temperature with appropriate unit symbol
 * @param temp - Temperature value
 * @param unit - 'metric' or 'imperial'
 * @returns Formatted temperature string (e.g., "25°C" or "77°F")
 */
export const formatTemperature = (temp: number, unit: UnitType): string => {
  const symbol = unit === 'metric' ? '°C' : '°F';
  return `${Math.round(temp)}${symbol}`;
};

/**
 * Convert m/s to km/h
 * @param ms - Wind speed in meters per second
 * @returns Wind speed in kilometers per hour
 */
export const msToKmh = (ms: number): number => {
  return Math.round(ms * 3.6);
};

/**
 * Convert m/s to mph
 * @param ms - Wind speed in meters per second
 * @returns Wind speed in miles per hour
 */
export const msToMph = (ms: number): number => {
  return Math.round(ms * 2.237);
};

/**
 * Format wind speed with appropriate unit
 * @param speed - Wind speed in m/s (from API)
 * @param unit - 'metric' or 'imperial'
 * @returns Formatted wind speed string (e.g., "15 km/h" or "9 mph")
 */
export const formatWindSpeed = (speed: number, unit: UnitType): string => {
  if (unit === 'metric') {
    const kmh = msToKmh(speed);
    return `${kmh} km/h`;
  } else {
    const mph = msToMph(speed);
    return `${mph} mph`;
  }
};

/**
 * Format visibility with appropriate unit
 * @param visibility - Visibility in kilometers
 * @param unit - 'metric' or 'imperial'
 * @returns Formatted visibility string (e.g., "10 km" or "6 mi")
 */
export const formatVisibility = (visibility: number, unit: UnitType): string => {
  if (unit === 'metric') {
    return `${Math.round(visibility)} km`;
  } else {
    const miles = visibility * 0.621371;
    return `${Math.round(miles)} mi`;
  }
};

/**
 * Get temperature unit symbol
 * @param unit - 'metric' or 'imperial'
 * @returns Unit symbol (°C or °F)
 */
export const getTemperatureUnit = (unit: UnitType): string => {
  return unit === 'metric' ? '°C' : '°F';
};

/**
 * Get wind speed unit
 * @param unit - 'metric' or 'imperial'
 * @returns Unit string (km/h or mph)
 */
export const getWindSpeedUnit = (unit: UnitType): string => {
  return unit === 'metric' ? 'km/h' : 'mph';
};

/**
 * Convert temperature based on unit
 * @param temp - Temperature value
 * @param fromUnit - Source unit
 * @param toUnit - Target unit
 * @returns Converted temperature
 */
export const convertTemperature = (temp: number, fromUnit: UnitType, toUnit: UnitType): number => {
  if (fromUnit === toUnit) return temp;

  if (fromUnit === 'metric' && toUnit === 'imperial') {
    return celsiusToFahrenheit(temp);
  } else {
    return fahrenheitToCelsius(temp);
  }
};
