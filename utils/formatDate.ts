/**
 * Format a Unix timestamp to a readable time string
 * @param timestamp - Unix timestamp in seconds
 * @param timezone - Timezone offset in seconds
 * @returns Formatted time string (e.g., "6:30 AM")
 */
export const formatTime = (timestamp: number, timezone: number = 0): string => {
  const date = new Date((timestamp + timezone) * 1000);

  const hours = date.getUTCHours();
  const minutes = date.getUTCMinutes();

  const period = hours >= 12 ? 'PM' : 'AM';
  const displayHours = hours % 12 || 12;
  const displayMinutes = minutes.toString().padStart(2, '0');

  return `${displayHours}:${displayMinutes} ${period}`;
};

/**
 * Format a date to show day name
 * @param date - Date object or date string
 * @returns Day name (e.g., "Monday")
 */
export const getDayName = (date: Date | string): string => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;

  return dateObj.toLocaleDateString('en-US', { weekday: 'long' });
};

/**
 * Format a date to show short day name
 * @param date - Date object or date string
 * @returns Short day name (e.g., "Mon")
 */
export const getShortDayName = (date: Date | string): string => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;

  return dateObj.toLocaleDateString('en-US', { weekday: 'short' });
};

/**
 * Format current date and time
 * @returns Formatted date string (e.g., "Monday, May 11, 2026")
 */
export const formatCurrentDate = (): string => {
  const now = new Date();

  return now.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

/**
 * Format date to month and day
 * @param date - Date object or date string
 * @returns Formatted date (e.g., "May 11")
 */
export const formatMonthDay = (date: Date | string): string => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;

  return dateObj.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
};

/**
 * Get relative time (e.g., "2 hours ago")
 * @param date - Date object
 * @returns Relative time string
 */
export const getRelativeTime = (date: Date): string => {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`;
  if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
  if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;

  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

/**
 * Check if it's currently daytime
 * @param currentTime - Current Unix timestamp
 * @param sunrise - Sunrise Unix timestamp
 * @param sunset - Sunset Unix timestamp
 * @returns true if it's daytime, false otherwise
 */
export const isDaytime = (currentTime: number, sunrise: number, sunset: number): boolean => {
  return currentTime >= sunrise && currentTime <= sunset;
};

/**
 * Format Unix timestamp to local date string
 * @param timestamp - Unix timestamp in seconds
 * @param timezone - Timezone offset in seconds
 * @returns Formatted date string
 */
export const formatDateFromTimestamp = (timestamp: number, timezone: number = 0): string => {
  const date = new Date((timestamp + timezone) * 1000);

  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
};
