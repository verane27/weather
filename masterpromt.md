Claude Code Prompt — Weather Forecast App (React Native + Expo)

ROLE
You are a senior full-stack mobile developer specializing in React Native and Expo. You have deep expertise in TypeScript, real-time API integration, Firebase backend services, Supabase storage, and production-grade mobile UI/UX design. You write clean, scalable, well-documented code and follow industry best practices at every step.

TASK
Build a complete, production-ready Weather Forecast Mobile Application using React Native and Expo. The app fetches real-time weather data for any city searched by the user, displays current conditions and a 5-day forecast, and uses dynamic theming that adapts to the current weather. Firebase is used for the database layer and Supabase Storage is used for any media assets (icons, user-uploaded content). Development must be executed in clearly defined phases — do not skip ahead or merge phases.

CONTENT
App Overview
The app allows users to search for any city worldwide and instantly see:

Current temperature, humidity, wind speed, and weather condition
A dynamic UI that changes color/theme based on weather (sunny, rainy, cloudy, night, etc.)
A 5-day weather forecast
Persistent storage of the last searched city


Tech Stack (Exact)
LayerTechnologyFrameworkReact Native with Expo (SDK 51+)LanguageTypeScript (strict mode)NavigationExpo Router (file-based routing)Weather APIOpenWeatherMap API (free tier)HTTP ClientAxiosDatabaseFirebase FirestoreAuthFirebase Anonymous AuthMedia/AssetsSupabase Storage bucketIcons@expo/vector-icons (Ionicons)Local StorageAsyncStorage (@react-native-async-storage/async-storage)StylingReact Native StyleSheet + LinearGradient (expo-linear-gradient)AnimationsReact Native Animated APIEnvironment Variablesexpo-constants + .env via babel-plugin-dotenv

API Details
OpenWeatherMap — two endpoints required:

Current Weather:
GET https://api.openweathermap.org/data/2.5/weather?q={city}&appid={API_KEY}&units=metric
5-Day Forecast:
GET https://api.openweathermap.org/data/2.5/forecast?q={city}&appid={API_KEY}&units=metric

Key response fields to use:

main.temp — current temperature
main.feels_like — feels like temperature
main.humidity — humidity percentage
wind.speed — wind speed in m/s
weather[0].main — condition string (e.g., "Rain", "Clear", "Clouds")
weather[0].description — detailed description
weather[0].icon — icon code (e.g., 01d, 10n) used for dynamic icons
sys.sunrise / sys.sunset — Unix timestamps
name + sys.country — city name and country code
For forecast: list[] array grouped by dt_txt date


Firebase Configuration

Enable Firestore (Native mode)
Enable Anonymous Authentication
Firestore collection structure:

users/
  {uid}/
    searchHistory/
      {docId}/
        city: string
        searchedAt: timestamp
        lat: number
        lon: number
    savedCities/
      {docId}/
        city: string
        country: string
        addedAt: timestamp

Security Rules: authenticated users (anonymous or registered) can only read/write their own documents
Store Firebase config in .env:

FIREBASE_API_KEY=
FIREBASE_AUTH_DOMAIN=
FIREBASE_PROJECT_ID=
FIREBASE_STORAGE_BUCKET=
FIREBASE_MESSAGING_SENDER_ID=
FIREBASE_APP_ID=

Supabase Configuration

Create a Supabase project and a public storage bucket named weather-assets
This bucket stores:

Custom weather condition illustrations (uploaded once as static assets)
Any future user profile avatars


Access via Supabase JS client using anon public key
Store config in .env:

SUPABASE_URL=
SUPABASE_ANON_KEY=

Bucket folder structure:

weather-assets/
  icons/
    clear-day.png
    clear-night.png
    cloudy.png
    rainy.png
    stormy.png
    snowy.png
    windy.png
    foggy.png

Screen & Feature Specifications
Screen 1 — Home / Search Screen (/)

Full-screen gradient background (default: deep blue)
Centered app logo/title: "SkyWatch"
Search bar with city input (TextInput) and a search button
"Use my location" button using expo-location
Display last searched city as a quick-access chip below the search bar
Recent search history list (pulled from Firestore, max 5 entries)
Each history item is tappable to re-load that city

Screen 2 — Current Weather Screen (/weather/[city])

Dynamic gradient background based on weather condition:

Clear + Day: #f7b733 → #fc4a1a (warm orange)
Clear + Night: #0f0c29 → #302b63 (deep purple)
Rain: #373B44 → #4286f4 (stormy blue)
Clouds: #757F9A → #D7DDE8 (muted grey)
Snow: #e0eafc → #cfdef3 (icy white-blue)
Thunderstorm: #200122 → #6f0000 (dark red)
Default: #1c92d2 → #f2fcfe


Top section:

City name (large, bold) + country code
Current date and local time
Weather condition icon (from Supabase bucket OR @expo/vector-icons fallback)
Main temperature (very large display text)
Condition label (e.g., "Heavy Rain")


Middle section (stats row):

Humidity (icon + %)
Wind Speed (icon + km/h)
Feels Like (icon + °C)
Visibility (icon + km)


Bottom section:

Sunrise and sunset times
Button/tab to switch to Forecast view



Screen 3 — 5-Day Forecast Screen (/weather/[city]/forecast)

Same dynamic gradient as Screen 2
Back button to return to current weather
Forecast data grouped by day (aggregate from the 3-hour interval list)
Each day card shows:

Day name (Monday, Tuesday…)
Weather icon
Condition label
High / Low temperature


Cards displayed in a vertical scrollable list
Animated card entrance (staggered slide-in from bottom using Animated API)

Screen 4 — Saved Cities Screen (/saved)

List of cities saved by the user (from Firestore savedCities)
Each item shows city name, country, current temp (fetched fresh on load)
Swipe-to-delete to remove a saved city
Tap to navigate to that city's weather screen
Empty state illustration when no cities are saved


Navigation Structure
app/
  _layout.tsx          → Root layout, tab navigator
  index.tsx            → Home / Search screen
  saved.tsx            → Saved cities screen
  weather/
    [city].tsx          → Current weather screen
    [city]/
      forecast.tsx      → 5-day forecast screen
Bottom tab navigator with 3 tabs:

Home (search icon)
Saved (bookmark icon)
Settings (gear icon — basic screen for unit toggle °C/°F)


State Management
Use React Context + useReducer (no external library needed):
WeatherContext:
  - currentWeather: WeatherData | null
  - forecast: ForecastDay[] | null
  - loading: boolean
  - error: string | null
  - unit: 'metric' | 'imperial'
  - lastCity: string | null

Actions:
  SET_WEATHER, SET_FORECAST, SET_LOADING, SET_ERROR, SET_UNIT, SET_LAST_CITY

TypeScript Types (define in /types/weather.ts)
typescripttype WeatherCondition = 'Clear' | 'Clouds' | 'Rain' | 'Drizzle' | 'Thunderstorm' | 'Snow' | 'Mist' | 'Fog' | 'Haze'

interface WeatherData {
  city: string
  country: string
  temp: number
  feelsLike: number
  humidity: number
  windSpeed: number
  visibility: number
  condition: WeatherCondition
  description: string
  iconCode: string
  sunrise: number
  sunset: number
  timezone: number
  isDay: boolean
}

interface ForecastDay {
  date: string
  dayName: string
  high: number
  low: number
  condition: WeatherCondition
  iconCode: string
  description: string
}

interface SearchHistoryItem {
  id: string
  city: string
  searchedAt: Date
  lat: number
  lon: number
}

Folder Structure
/
├── app/
│   ├── _layout.tsx
│   ├── index.tsx
│   ├── saved.tsx
│   ├── settings.tsx
│   └── weather/
│       ├── [city].tsx
│       └── [city]/
│           └── forecast.tsx
├── components/
│   ├── SearchBar.tsx
│   ├── WeatherCard.tsx
│   ├── ForecastCard.tsx
│   ├── StatBadge.tsx
│   ├── CityChip.tsx
│   ├── LoadingSpinner.tsx
│   └── ErrorMessage.tsx
├── context/
│   └── WeatherContext.tsx
├── services/
│   ├── weatherApi.ts        ← Axios calls to OpenWeatherMap
│   ├── firebase.ts          ← Firebase init + Firestore helpers
│   └── supabase.ts          ← Supabase client + storage helpers
├── hooks/
│   ├── useWeather.ts
│   ├── useForecast.ts
│   └── useLocation.ts
├── utils/
│   ├── weatherTheme.ts      ← Maps condition → gradient colors
│   ├── weatherIcons.ts      ← Maps icon code → icon component/image
│   ├── formatDate.ts
│   └── convertUnits.ts
├── types/
│   └── weather.ts
├── constants/
│   └── colors.ts
├── assets/
│   └── (local fallback icons only)
├── .env
├── app.json
├── tsconfig.json
└── package.json

CONSTRAINTS
Development Rules

Never skip a phase. Complete and verify each phase before starting the next.
TypeScript strict mode must be on throughout — no use of any.
No hardcoded API keys — all secrets live in .env only.
Every service function (Firebase, Supabase, API calls) must have try/catch error handling.
Loading and error states must be handled visually on every screen — never leave the user with a blank screen.
Do not use class components — functional components and hooks only.
Do not install unnecessary packages — stick to the stack defined above.
Supabase is only for media — do not use Supabase for auth or relational data.
Firebase is only for structured data — do not store media blobs in Firestore.
All screens must work on both iOS and Android — test layout on both platform styles.


PHASES

PHASE 1 — Project Scaffolding & Environment Setup
Goal: Get a running Expo project with all dependencies installed, environment variables configured, and Firebase + Supabase clients initialized and tested.
Steps:

Initialize new Expo project: npx create-expo-app SkyWatch --template expo-template-blank-typescript
Install all required dependencies in one pass:

   expo-router expo-linear-gradient expo-location expo-constants
   axios @react-native-async-storage/async-storage
   firebase @supabase/supabase-js
   babel-plugin-dotenv
   @expo/vector-icons
   react-native-safe-area-context react-native-screens

Configure babel.config.js for dotenv support
Set up app.json with correct scheme, name, and slug for Expo Router
Create .env file with all placeholder keys (Firebase + Supabase + OpenWeatherMap)
Create /services/firebase.ts — initialize Firebase app, Firestore, and Anonymous Auth; export db and auth
Create /services/supabase.ts — initialize Supabase client; export supabase; write a helper getAssetUrl(path: string): string that returns public URL for a given bucket path
Verify Firebase connection by writing and reading a test Firestore document
Verify Supabase connection by listing files in the weather-assets bucket
Create root _layout.tsx with Expo Router tab navigator (3 tabs: Home, Saved, Settings) — placeholder screens only

Deliverable: App launches on simulator, tab navigation works, Firebase and Supabase connections confirmed in console logs.

PHASE 2 — Weather API Service & TypeScript Types
Goal: Build the complete data layer — API service, types, and utility functions — before any UI work.
Steps:

Define all TypeScript interfaces and types in /types/weather.ts (as specified above)
Create /services/weatherApi.ts:

getCurrentWeather(city: string, unit: 'metric' | 'imperial'): Promise<WeatherData> — fetches and maps current weather response to WeatherData type
getForecast(city: string, unit: 'metric' | 'imperial'): Promise<ForecastDay[]> — fetches forecast and groups 3-hour intervals into daily summaries (take midday reading per day, compute high/low across all readings that day)
getWeatherByCoords(lat: number, lon: number, unit: string): Promise<WeatherData> — for GPS-based lookup
All functions must have full error handling with typed errors


Create /utils/weatherTheme.ts:

getGradient(condition: WeatherCondition, isDay: boolean): [string, string] — returns gradient color pair
getThemeTextColor(condition: WeatherCondition): string — returns appropriate text color for contrast


Create /utils/weatherIcons.ts:

getIconName(iconCode: string): string — maps OWM icon codes to Ionicons icon names
getSupabaseIconUrl(condition: WeatherCondition, isDay: boolean): string — returns Supabase public URL for custom illustration


Create /utils/formatDate.ts — helpers for formatting Unix timestamps, day names, and time strings
Create /utils/convertUnits.ts — helpers for °C ↔ °F and m/s ↔ km/h ↔ mph
Create /context/WeatherContext.tsx — full context with useReducer, all actions, and a WeatherProvider wrapper
Create /hooks/useWeather.ts, /hooks/useForecast.ts, /hooks/useLocation.ts
Write a manual test by calling getCurrentWeather("London", "metric") in the root layout and logging the result

Deliverable: Full typed data layer working; London weather data logs correctly to console with no TypeScript errors.

PHASE 3 — Home / Search Screen
Goal: Build the fully functional search screen with Firebase history integration.
Steps:

Build SearchBar.tsx component — controlled TextInput with search button and clear button; triggers search on submit
Build CityChip.tsx — small tappable pill component for quick city access
Build LoadingSpinner.tsx — animated spinner with a weather-appropriate message
Build ErrorMessage.tsx — error card with icon, message text, and a retry button
Create Firestore helper functions in /services/firebase.ts:

saveSearchHistory(uid: string, city: string, lat: number, lon: number): Promise<void>
getSearchHistory(uid: string): Promise<SearchHistoryItem[]> — returns last 5, ordered by searchedAt desc
deleteSingleHistory(uid: string, docId: string): Promise<void>


Build app/index.tsx (Home screen):

On mount: sign in anonymously with Firebase Auth, load search history from Firestore, load last city from AsyncStorage
Display search bar, last city chip, recent history list
On search submit: call getCurrentWeather, save to history in Firestore, save city to AsyncStorage, navigate to /weather/[city]
"Use My Location" button: call useLocation hook, reverse-geocode with getWeatherByCoords, then navigate
Show loading state during API call, error state on failure


Apply background gradient using expo-linear-gradient (default deep blue: #1c1c2e → #2d2d44)
Typography: city name large and bold, dates/labels smaller and semi-transparent white

Deliverable: User can search a city, see loading/error states, history saves to Firestore and displays correctly.

PHASE 4 — Current Weather Screen
Goal: Build the visually dynamic main weather display screen.
Steps:

Build StatBadge.tsx — reusable card component: icon (Ionicons) + label + value; used for humidity, wind, feels-like, visibility
Build app/weather/[city].tsx:

Read city param from Expo Router using useLocalSearchParams()
On mount: call getCurrentWeather(city, unit) via the weather hook
Apply dynamic gradient using getGradient(condition, isDay) from weatherTheme utility
Render full weather display as specified in Screen 2 above
Attempt to load weather illustration from Supabase bucket using getSupabaseIconUrl; fall back to Ionicons if fetch fails
Animate temperature text entrance with Animated.spring
Add a "Save City" button that writes to Firestore savedCities collection
Add "View 5-Day Forecast" button that navigates to /weather/[city]/forecast


Handle edge cases:

City not found (404 from API) → show "City not found" error with search again button
Network error → show retry option
Night vs day detection using sunrise/sunset + current UTC + timezone offset



Deliverable: Fully styled, dynamic weather screen renders correctly for multiple cities with correct theme switching.

PHASE 5 — 5-Day Forecast Screen
Goal: Build the animated forecast screen.
Steps:

Build ForecastCard.tsx — card component showing day name, icon, condition, high/low temps; accepts an animationDelay prop for stagger effect
Build app/weather/[city]/forecast.tsx:

Read city from parent route params
On mount: call getForecast(city, unit) from weather service
Render list of ForecastCard components
Implement staggered entrance animation: each card slides up from below with a 100ms delay between cards using Animated.timing
Apply same dynamic gradient as the current weather screen for visual continuity
Back button navigates to /weather/[city]


Group forecast data: filter list[] from OWM to one entry per day (prefer the reading closest to 12:00 local time); compute daily high as max main.temp_max, daily low as min main.temp_min across all readings for that date

Deliverable: Forecast screen shows 5 animated cards with correct data, consistent theming with weather screen.

PHASE 6 — Saved Cities Screen
Goal: Build the saved cities management screen.
Steps:

Build app/saved.tsx:

On mount: sign in anonymously if not already; load savedCities from Firestore
For each saved city, fetch its current temperature from OpenWeatherMap (parallel requests with Promise.all)
Render list of city cards showing name, country, and current temperature
Implement swipe-to-delete using React Native's Animated + PanResponder (no external library) or TouchableHighlight with a delete button
On delete: remove from Firestore and remove from list state
Tap a city → navigate to /weather/[city]


Empty state: display a centered illustration (loaded from Supabase weather-assets/icons/) with text "No saved cities yet — search and save a city to see it here"
Handle loading state (skeleton placeholders) while fetching temperatures

Deliverable: Saved cities screen loads, displays live temperatures, supports delete, and navigates correctly.

PHASE 7 — Settings Screen & Unit Toggle
Goal: Allow user to switch between metric and imperial units with global state update.
Steps:

Build app/settings.tsx:

Toggle between °C (metric) and °F (imperial)
Toggle between km/h and mph for wind speed
Persist unit preference to AsyncStorage
Dispatch SET_UNIT action to WeatherContext on change


Update all weather display components to read unit from context and format values accordingly using convertUnits.ts helpers
When unit changes, re-fetch weather data for the currently displayed city automatically

Deliverable: Switching units in settings updates all weather displays globally and persists across app restarts.

PHASE 8 — Polish, Error Handling & Final QA
Goal: Harden the app, improve UX details, and ensure it is ready for use.
Steps:

Audit every screen for missing loading and error states — every async operation must have both
Add pull-to-refresh on the Saved Cities screen
Add haptic feedback (expo-haptics) on search submit and save city actions
Add a splash screen and app icon in app.json (use placeholder assets if needed)
Ensure all text is readable against dynamic backgrounds (check contrast on all gradient themes)
Add keyboard dismissal handling on the search bar (tap outside dismisses keyboard)
Test all screens in both light and dark OS mode — gradients should remain legible in both
Test on iOS simulator and Android emulator — fix any platform-specific layout issues
Review all Firestore security rules — confirm anonymous users cannot read other users' datamit returns clean)

Deliverable: Clean, fully functional app with no TypeScript errors, consistent UX across all screens and both platforms.