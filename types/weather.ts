/**
 * Weather Types and Interfaces for SkyWatch App
 */

export type WeatherCondition =
  | 'Clear'
  | 'Clouds'
  | 'Rain'
  | 'Drizzle'
  | 'Thunderstorm'
  | 'Snow'
  | 'Mist'
  | 'Fog'
  | 'Haze';

export interface WeatherData {
  city: string;
  country: string;
  temp: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  visibility: number;
  condition: WeatherCondition;
  description: string;
  iconCode: string;
  sunrise: number;
  sunset: number;
  timezone: number;
  isDay: boolean;
  lat?: number;
  lon?: number;
}

export interface ForecastDay {
  date: string;
  dayName: string;
  high: number;
  low: number;
  condition: WeatherCondition;
  iconCode: string;
  description: string;
}

export interface SearchHistoryItem {
  id: string;
  city: string;
  searchedAt: Date;
  lat: number;
  lon: number;
}

export interface SavedCity {
  id: string;
  city: string;
  country: string;
  addedAt: Date;
  currentTemp?: number;
}

export type UnitType = 'metric' | 'imperial';

export interface WeatherState {
  currentWeather: WeatherData | null;
  forecast: ForecastDay[] | null;
  loading: boolean;
  error: string | null;
  unit: UnitType;
  lastCity: string | null;
}

export type WeatherAction =
  | { type: 'SET_WEATHER'; payload: WeatherData }
  | { type: 'SET_FORECAST'; payload: ForecastDay[] }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'SET_UNIT'; payload: UnitType }
  | { type: 'SET_LAST_CITY'; payload: string };

// OpenWeatherMap API Response Types
export interface OWMWeatherResponse {
  coord: {
    lon: number;
    lat: number;
  };
  weather: Array<{
    id: number;
    main: string;
    description: string;
    icon: string;
  }>;
  base: string;
  main: {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    pressure: number;
    humidity: number;
  };
  visibility: number;
  wind: {
    speed: number;
    deg: number;
  };
  clouds: {
    all: number;
  };
  dt: number;
  sys: {
    type: number;
    id: number;
    country: string;
    sunrise: number;
    sunset: number;
  };
  timezone: number;
  id: number;
  name: string;
  cod: number;
}

export interface OWMForecastResponse {
  cod: string;
  message: number;
  cnt: number;
  list: Array<{
    dt: number;
    main: {
      temp: number;
      feels_like: number;
      temp_min: number;
      temp_max: number;
      pressure: number;
      sea_level: number;
      grnd_level: number;
      humidity: number;
      temp_kf: number;
    };
    weather: Array<{
      id: number;
      main: string;
      description: string;
      icon: string;
    }>;
    clouds: {
      all: number;
    };
    wind: {
      speed: number;
      deg: number;
      gust: number;
    };
    visibility: number;
    pop: number;
    sys: {
      pod: string;
    };
    dt_txt: string;
  }>;
  city: {
    id: number;
    name: string;
    coord: {
      lat: number;
      lon: number;
    };
    country: string;
    population: number;
    timezone: number;
    sunrise: number;
    sunset: number;
  };
}
