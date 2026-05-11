import { createClient, SupabaseClient } from '@supabase/supabase-js';
import Constants from 'expo-constants';

// Supabase configuration from environment variables
const supabaseUrl = process.env.SUPABASE_URL || Constants.expoConfig?.extra?.SUPABASE_URL || '';
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY || Constants.expoConfig?.extra?.SUPABASE_ANON_KEY || '';

// Initialize Supabase client
export const supabase: SupabaseClient = createClient(supabaseUrl, supabaseAnonKey);

/**
 * Get public URL for an asset in Supabase storage
 * @param path - Path to the asset in the bucket (e.g., 'icons/clear-day.png')
 * @returns Public URL string
 */
export const getAssetUrl = (path: string): string => {
  const bucketName = 'weather-assets';

  try {
    const { data } = supabase.storage.from(bucketName).getPublicUrl(path);

    if (data && data.publicUrl) {
      console.log(`✅ Supabase: Generated URL for ${path}`);
      return data.publicUrl;
    }

    console.warn(`⚠️ Supabase: Could not generate URL for ${path}`);
    return '';
  } catch (error) {
    console.error('❌ Supabase: Error getting asset URL:', error);
    return '';
  }
};

/**
 * List all files in the weather-assets bucket
 * @returns Array of file names
 */
export const listWeatherAssets = async (): Promise<string[]> => {
  try {
    const { data, error } = await supabase.storage
      .from('weather-assets')
      .list('icons', {
        limit: 100,
        offset: 0,
      });

    if (error) {
      console.error('❌ Supabase: Error listing files:', error);
      throw error;
    }

    if (data) {
      const fileNames = data.map(file => file.name);
      console.log(`✅ Supabase: Found ${fileNames.length} files in weather-assets bucket`);
      return fileNames;
    }

    return [];
  } catch (error) {
    console.error('❌ Supabase: Error listing weather assets:', error);
    throw error;
  }
};

/**
 * Test Supabase connection by listing files in the bucket
 * @returns true if connection successful, false otherwise
 */
export const testSupabaseConnection = async (): Promise<boolean> => {
  try {
    console.log('🔍 Supabase: Testing connection...');

    // Try to list files in the weather-assets bucket
    const files = await listWeatherAssets();

    if (files) {
      console.log('✅ Supabase: Connection test successful');
      return true;
    }

    return false;
  } catch (error) {
    console.error('❌ Supabase: Connection test failed:', error);
    return false;
  }
};

/**
 * Get URL for a weather icon based on condition and time of day
 * @param condition - Weather condition (e.g., 'Clear', 'Rain', 'Clouds')
 * @param isDay - Whether it's daytime
 * @returns Public URL for the icon
 */
export const getWeatherIconUrl = (condition: string, isDay: boolean): string => {
  let iconName = '';

  switch (condition.toLowerCase()) {
    case 'clear':
      iconName = isDay ? 'clear-day.png' : 'clear-night.png';
      break;
    case 'clouds':
      iconName = 'cloudy.png';
      break;
    case 'rain':
    case 'drizzle':
      iconName = 'rainy.png';
      break;
    case 'thunderstorm':
      iconName = 'stormy.png';
      break;
    case 'snow':
      iconName = 'snowy.png';
      break;
    case 'mist':
    case 'fog':
    case 'haze':
      iconName = 'foggy.png';
      break;
    default:
      iconName = isDay ? 'clear-day.png' : 'clear-night.png';
  }

  return getAssetUrl(`icons/${iconName}`);
};
