import axios from 'axios';
import Constants from 'expo-constants';
import {
  WeatherData,
  ForecastDay,
  WeatherCondition,
  UnitType,
  OWMWeatherResponse,
  OWMForecastResponse,
} from '../types/weather';

const API_KEY = process.env.OPENWEATHERMAP_API_KEY || Constants.expoConfig?.extra?.OPENWEATHERMAP_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

/**
 * Map OWM weather condition to our WeatherCondition type
 */
const mapWeatherCondition = (condition: string): WeatherCondition => {
  const conditionLower = condition.toLowerCase();

  if (conditionLower.includes('clear')) return 'Clear';
  if (conditionLower.includes('cloud')) return 'Clouds';
  if (conditionLower.includes('rain')) return 'Rain';
  if (conditionLower.includes('drizzle')) return 'Drizzle';
  if (conditionLower.includes('thunder') || conditionLower.includes('storm')) return 'Thunderstorm';
  if (conditionLower.includes('snow')) return 'Snow';
  if (conditionLower.includes('mist')) return 'Mist';
  if (conditionLower.includes('fog')) return 'Fog';
  if (conditionLower.includes('haze')) return 'Haze';

  return 'Clear'; // Default fallback
};

/**
 * Determine if it's currently daytime based on sunrise, sunset, and current time
 */
const isCurrentlyDay = (currentTime: number, sunrise: number, sunset: number, timezone: number): boolean => {
  const localTime = currentTime + timezone;
  const localSunrise = sunrise + timezone;
  const localSunset = sunset + timezone;

  return localTime >= localSunrise && localTime <= localSunset;
};

/**
 * Get current weather for a city
 * @param city - City name
 * @param unit - 'metric' or 'imperial'
 * @returns WeatherData object
 */
export const getCurrentWeather = async (city: string, unit: UnitType = 'metric'): Promise<WeatherData> => {
  try {
    if (!API_KEY) {
      throw new Error('OpenWeatherMap API key is not configured');
    }

    const url = `${BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=${unit}`;

    console.log(`🌤️  Fetching weather for: ${city}`);

    const response = await axios.get<OWMWeatherResponse>(url);
    const data = response.data;

    const condition = mapWeatherCondition(data.weather[0].main);
    const isDay = isCurrentlyDay(data.dt, data.sys.sunrise, data.sys.sunset, data.timezone);

    const weatherData: WeatherData = {
      city: data.name,
      country: data.sys.country,
      temp: Math.round(data.main.temp),
      feelsLike: Math.round(data.main.feels_like),
      humidity: data.main.humidity,
      windSpeed: data.wind.speed,
      visibility: data.visibility / 1000, // Convert to km
      condition,
      description: data.weather[0].description,
      iconCode: data.weather[0].icon,
      sunrise: data.sys.sunrise,
      sunset: data.sys.sunset,
      timezone: data.timezone,
      isDay,
      lat: data.coord.lat,
      lon: data.coord.lon,
    };

    console.log(`✅ Weather fetched successfully for ${city}: ${weatherData.temp}°${unit === 'metric' ? 'C' : 'F'}`);

    return weatherData;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      if (error.response?.status === 404) {
        throw new Error(`City "${city}" not found. Please check the spelling and try again.`);
      } else if (error.response?.status === 401) {
        throw new Error('Invalid API key. Please check your OpenWeatherMap API configuration.');
      } else {
        throw new Error(`Weather service error: ${error.message}`);
      }
    }

    console.error('❌ Error fetching weather:', error);
    throw new Error('Failed to fetch weather data. Please check your internet connection.');
  }
};

/**
 * Get 5-day weather forecast for a city
 * @param city - City name
 * @param unit - 'metric' or 'imperial'
 * @returns Array of ForecastDay objects
 */
export const getForecast = async (city: string, unit: UnitType = 'metric'): Promise<ForecastDay[]> => {
  try {
    if (!API_KEY) {
      throw new Error('OpenWeatherMap API key is not configured');
    }

    const url = `${BASE_URL}/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=${unit}`;

    console.log(`📅 Fetching forecast for: ${city}`);

    const response = await axios.get<OWMForecastResponse>(url);
    const data = response.data;

    // Group forecast data by day
    const forecastByDay = new Map<string, any[]>();

    data.list.forEach((item) => {
      const date = item.dt_txt.split(' ')[0]; // Get date part (YYYY-MM-DD)

      if (!forecastByDay.has(date)) {
        forecastByDay.set(date, []);
      }

      forecastByDay.get(date)?.push(item);
    });

    // Process each day's data
    const forecast: ForecastDay[] = [];
    let processedDays = 0;

    forecastByDay.forEach((dayData, dateStr) => {
      if (processedDays >= 5) return; // Only get 5 days

      // Find the midday reading (closest to 12:00)
      const middayReading = dayData.reduce((closest, current) => {
        const currentHour = parseInt(current.dt_txt.split(' ')[1].split(':')[0]);
        const closestHour = parseInt(closest.dt_txt.split(' ')[1].split(':')[0]);

        return Math.abs(currentHour - 12) < Math.abs(closestHour - 12) ? current : closest;
      });

      // Calculate high and low for the day
      const temps = dayData.map((item) => item.main.temp);
      const high = Math.round(Math.max(...temps));
      const low = Math.round(Math.min(...temps));

      // Get day name
      const date = new Date(dateStr);
      const dayName = date.toLocaleDateString('en-US', { weekday: 'long' });

      const condition = mapWeatherCondition(middayReading.weather[0].main);

      forecast.push({
        date: dateStr,
        dayName,
        high,
        low,
        condition,
        iconCode: middayReading.weather[0].icon,
        description: middayReading.weather[0].description,
      });

      processedDays++;
    });

    console.log(`✅ Forecast fetched successfully for ${city}: ${forecast.length} days`);

    return forecast;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      if (error.response?.status === 404) {
        throw new Error(`City "${city}" not found. Please check the spelling and try again.`);
      } else if (error.response?.status === 401) {
        throw new Error('Invalid API key. Please check your OpenWeatherMap API configuration.');
      } else {
        throw new Error(`Forecast service error: ${error.message}`);
      }
    }

    console.error('❌ Error fetching forecast:', error);
    throw new Error('Failed to fetch forecast data. Please check your internet connection.');
  }
};

/**
 * Get weather by coordinates (for GPS-based lookup)
 * @param lat - Latitude
 * @param lon - Longitude
 * @param unit - 'metric' or 'imperial'
 * @returns WeatherData object
 */
export const getWeatherByCoords = async (
  lat: number,
  lon: number,
  unit: UnitType = 'metric'
): Promise<WeatherData> => {
  try {
    if (!API_KEY) {
      throw new Error('OpenWeatherMap API key is not configured');
    }

    const url = `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=${unit}`;

    console.log(`📍 Fetching weather for coordinates: ${lat}, ${lon}`);

    const response = await axios.get<OWMWeatherResponse>(url);
    const data = response.data;

    const condition = mapWeatherCondition(data.weather[0].main);
    const isDay = isCurrentlyDay(data.dt, data.sys.sunrise, data.sys.sunset, data.timezone);

    const weatherData: WeatherData = {
      city: data.name,
      country: data.sys.country,
      temp: Math.round(data.main.temp),
      feelsLike: Math.round(data.main.feels_like),
      humidity: data.main.humidity,
      windSpeed: data.wind.speed,
      visibility: data.visibility / 1000,
      condition,
      description: data.weather[0].description,
      iconCode: data.weather[0].icon,
      sunrise: data.sys.sunrise,
      sunset: data.sys.sunset,
      timezone: data.timezone,
      isDay,
      lat: data.coord.lat,
      lon: data.coord.lon,
    };

    console.log(`✅ Weather fetched successfully for coordinates: ${weatherData.city}`);

    return weatherData;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      if (error.response?.status === 401) {
        throw new Error('Invalid API key. Please check your OpenWeatherMap API configuration.');
      } else {
        throw new Error(`Weather service error: ${error.message}`);
      }
    }

    console.error('❌ Error fetching weather by coordinates:', error);
    throw new Error('Failed to fetch weather data. Please check your internet connection.');
  }
};
