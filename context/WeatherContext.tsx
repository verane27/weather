import React, { createContext, useReducer, useContext, ReactNode } from 'react';
import { WeatherState, WeatherAction, WeatherData, ForecastDay, UnitType } from '../types/weather';

// Initial state
const initialState: WeatherState = {
  currentWeather: null,
  forecast: null,
  loading: false,
  error: null,
  unit: 'metric',
  lastCity: null,
};

// Reducer function
const weatherReducer = (state: WeatherState, action: WeatherAction): WeatherState => {
  switch (action.type) {
    case 'SET_WEATHER':
      return {
        ...state,
        currentWeather: action.payload,
        error: null,
      };

    case 'SET_FORECAST':
      return {
        ...state,
        forecast: action.payload,
        error: null,
      };

    case 'SET_LOADING':
      return {
        ...state,
        loading: action.payload,
      };

    case 'SET_ERROR':
      return {
        ...state,
        error: action.payload,
        loading: false,
      };

    case 'SET_UNIT':
      return {
        ...state,
        unit: action.payload,
      };

    case 'SET_LAST_CITY':
      return {
        ...state,
        lastCity: action.payload,
      };

    default:
      return state;
  }
};

// Context type
interface WeatherContextType {
  state: WeatherState;
  setWeather: (weather: WeatherData) => void;
  setForecast: (forecast: ForecastDay[]) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setUnit: (unit: UnitType) => void;
  setLastCity: (city: string) => void;
  clearWeather: () => void;
}

// Create context
const WeatherContext = createContext<WeatherContextType | undefined>(undefined);

// Provider props
interface WeatherProviderProps {
  children: ReactNode;
}

// Provider component
export const WeatherProvider: React.FC<WeatherProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(weatherReducer, initialState);

  const setWeather = (weather: WeatherData) => {
    dispatch({ type: 'SET_WEATHER', payload: weather });
  };

  const setForecast = (forecast: ForecastDay[]) => {
    dispatch({ type: 'SET_FORECAST', payload: forecast });
  };

  const setLoading = (loading: boolean) => {
    dispatch({ type: 'SET_LOADING', payload: loading });
  };

  const setError = (error: string | null) => {
    dispatch({ type: 'SET_ERROR', payload: error });
  };

  const setUnit = (unit: UnitType) => {
    dispatch({ type: 'SET_UNIT', payload: unit });
  };

  const setLastCity = (city: string) => {
    dispatch({ type: 'SET_LAST_CITY', payload: city });
  };

  const clearWeather = () => {
    dispatch({ type: 'SET_WEATHER', payload: null as any });
    dispatch({ type: 'SET_FORECAST', payload: null as any });
    dispatch({ type: 'SET_ERROR', payload: null });
  };

  const value: WeatherContextType = {
    state,
    setWeather,
    setForecast,
    setLoading,
    setError,
    setUnit,
    setLastCity,
    clearWeather,
  };

  return <WeatherContext.Provider value={value}>{children}</WeatherContext.Provider>;
};

// Custom hook to use the weather context
export const useWeatherContext = (): WeatherContextType => {
  const context = useContext(WeatherContext);

  if (context === undefined) {
    throw new Error('useWeatherContext must be used within a WeatherProvider');
  }

  return context;
};
