import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, getDocs, deleteDoc, doc, query, orderBy, limit, Timestamp } from 'firebase/firestore';
import { getAuth, signInAnonymously, Auth } from 'firebase/auth';
import Constants from 'expo-constants';

// Firebase configuration from environment variables
const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY || Constants.expoConfig?.extra?.FIREBASE_API_KEY,
  authDomain: process.env.FIREBASE_AUTH_DOMAIN || Constants.expoConfig?.extra?.FIREBASE_AUTH_DOMAIN,
  projectId: process.env.FIREBASE_PROJECT_ID || Constants.expoConfig?.extra?.FIREBASE_PROJECT_ID,
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET || Constants.expoConfig?.extra?.FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID || Constants.expoConfig?.extra?.FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.FIREBASE_APP_ID || Constants.expoConfig?.extra?.FIREBASE_APP_ID,
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore and Auth
export const db = getFirestore(app);
export const auth: Auth = getAuth(app);

/**
 * Sign in anonymously to Firebase
 * @returns Promise with user credentials
 */
export const signInAnonymouslyUser = async () => {
  try {
    const userCredential = await signInAnonymously(auth);
    console.log('✅ Firebase: Signed in anonymously', userCredential.user.uid);
    return userCredential;
  } catch (error) {
    console.error('❌ Firebase: Error signing in anonymously:', error);
    throw error;
  }
};

/**
 * Save a city to search history
 * @param uid - User ID
 * @param city - City name
 * @param lat - Latitude
 * @param lon - Longitude
 */
export const saveSearchHistory = async (
  uid: string,
  city: string,
  lat: number,
  lon: number
): Promise<void> => {
  try {
    const searchHistoryRef = collection(db, `users/${uid}/searchHistory`);
    await addDoc(searchHistoryRef, {
      city,
      searchedAt: Timestamp.now(),
      lat,
      lon,
    });
    console.log(`✅ Firebase: Saved search history for ${city}`);
  } catch (error) {
    console.error('❌ Firebase: Error saving search history:', error);
    throw error;
  }
};

/**
 * Get search history for a user
 * @param uid - User ID
 * @returns Array of search history items
 */
export const getSearchHistory = async (uid: string): Promise<any[]> => {
  try {
    const searchHistoryRef = collection(db, `users/${uid}/searchHistory`);
    const q = query(searchHistoryRef, orderBy('searchedAt', 'desc'), limit(5));
    const querySnapshot = await getDocs(q);

    const history = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }));

    console.log(`✅ Firebase: Retrieved ${history.length} search history items`);
    return history;
  } catch (error) {
    console.error('❌ Firebase: Error getting search history:', error);
    throw error;
  }
};

/**
 * Delete a single search history item
 * @param uid - User ID
 * @param docId - Document ID to delete
 */
export const deleteSingleHistory = async (uid: string, docId: string): Promise<void> => {
  try {
    const docRef = doc(db, `users/${uid}/searchHistory`, docId);
    await deleteDoc(docRef);
    console.log(`✅ Firebase: Deleted search history item ${docId}`);
  } catch (error) {
    console.error('❌ Firebase: Error deleting search history:', error);
    throw error;
  }
};

/**
 * Save a city to saved cities
 * @param uid - User ID
 * @param city - City name
 * @param country - Country code
 */
export const saveCityToFavorites = async (
  uid: string,
  city: string,
  country: string
): Promise<void> => {
  try {
    const savedCitiesRef = collection(db, `users/${uid}/savedCities`);
    await addDoc(savedCitiesRef, {
      city,
      country,
      addedAt: Timestamp.now(),
    });
    console.log(`✅ Firebase: Saved city ${city} to favorites`);
  } catch (error) {
    console.error('❌ Firebase: Error saving city to favorites:', error);
    throw error;
  }
};

/**
 * Get saved cities for a user
 * @param uid - User ID
 * @returns Array of saved cities
 */
export const getSavedCities = async (uid: string): Promise<any[]> => {
  try {
    const savedCitiesRef = collection(db, `users/${uid}/savedCities`);
    const q = query(savedCitiesRef, orderBy('addedAt', 'desc'));
    const querySnapshot = await getDocs(q);

    const cities = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }));

    console.log(`✅ Firebase: Retrieved ${cities.length} saved cities`);
    return cities;
  } catch (error) {
    console.error('❌ Firebase: Error getting saved cities:', error);
    throw error;
  }
};

/**
 * Delete a saved city
 * @param uid - User ID
 * @param docId - Document ID to delete
 */
export const deleteSavedCity = async (uid: string, docId: string): Promise<void> => {
  try {
    const docRef = doc(db, `users/${uid}/savedCities`, docId);
    await deleteDoc(docRef);
    console.log(`✅ Firebase: Deleted saved city ${docId}`);
  } catch (error) {
    console.error('❌ Firebase: Error deleting saved city:', error);
    throw error;
  }
};

/**
 * Test Firebase connection by writing and reading a test document
 */
export const testFirebaseConnection = async (): Promise<boolean> => {
  try {
    // Sign in anonymously first
    const userCredential = await signInAnonymouslyUser();
    const uid = userCredential.user.uid;

    // Write a test document
    const testRef = collection(db, `users/${uid}/test`);
    const docRef = await addDoc(testRef, {
      testField: 'Hello from SkyWatch!',
      timestamp: Timestamp.now(),
    });

    console.log('✅ Firebase: Test document written with ID:', docRef.id);

    // Read the test document
    const testQuery = query(testRef, limit(1));
    const querySnapshot = await getDocs(testQuery);

    if (!querySnapshot.empty) {
      console.log('✅ Firebase: Test document read successfully');

      // Clean up - delete test document
      await deleteDoc(doc(db, `users/${uid}/test`, docRef.id));
      console.log('✅ Firebase: Test document cleaned up');

      return true;
    }

    return false;
  } catch (error) {
    console.error('❌ Firebase: Connection test failed:', error);
    return false;
  }
};
