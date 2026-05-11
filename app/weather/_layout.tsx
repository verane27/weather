import { Stack } from 'expo-router';

export default function WeatherLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: '#1c1c2e',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen
        name="[city]"
        options={{
          headerShown: true,
        }}
      />
    </Stack>
  );
}
