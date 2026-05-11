import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useEffect } from 'react';
import { testFirebaseConnection } from '../services/firebase';
import { testSupabaseConnection } from '../services/supabase';

export default function RootLayout() {
  useEffect(() => {
    console.log('🚀 SkyWatch App Initialized');

    // Test Firebase and Supabase connections
    const testConnections = async () => {
      console.log('\n========================================');
      console.log('PHASE 1: Testing Service Connections');
      console.log('========================================\n');

      // Test Firebase
      console.log('📡 Testing Firebase connection...');
      const firebaseOk = await testFirebaseConnection();
      if (firebaseOk) {
        console.log('✅ Firebase: All tests passed!\n');
      } else {
        console.log('❌ Firebase: Tests failed. Please check your .env configuration.\n');
      }

      // Test Supabase
      console.log('📡 Testing Supabase connection...');
      const supabaseOk = await testSupabaseConnection();
      if (supabaseOk) {
        console.log('✅ Supabase: All tests passed!\n');
      } else {
        console.log('⚠️  Supabase: Connection test failed. This may be expected if you haven\'t set up the bucket yet.\n');
      }

      console.log('========================================');
      console.log('PHASE 1 DELIVERABLE: ' + (firebaseOk ? '✅ COMPLETE' : '⚠️ NEEDS CONFIGURATION'));
      console.log('========================================\n');
    };

    testConnections();
  }, []);

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#4A90E2',
        tabBarInactiveTintColor: '#8E8E93',
        tabBarStyle: {
          backgroundColor: '#1c1c2e',
          borderTopColor: '#2d2d44',
          borderTopWidth: 1,
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
        headerStyle: {
          backgroundColor: '#1c1c2e',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="search" size={size} color={color} />
          ),
          headerTitle: 'SkyWatch',
        }}
      />
      <Tabs.Screen
        name="saved"
        options={{
          title: 'Saved',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="bookmark" size={size} color={color} />
          ),
          headerTitle: 'Saved Cities',
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="settings" size={size} color={color} />
          ),
          headerTitle: 'Settings',
        }}
      />
      <Tabs.Screen
        name="weather"
        options={{
          href: null, // Hide from tab bar
        }}
      />
    </Tabs>
  );
}
