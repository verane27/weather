import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function HomeScreen() {
  return (
    <LinearGradient
      colors={['#1c1c2e', '#2d2d44']}
      style={styles.container}
    >
      <View style={styles.content}>
        <Text style={styles.title}>SkyWatch</Text>
        <Text style={styles.subtitle}>Weather Forecast App</Text>
        <Text style={styles.placeholder}>Home Screen - Coming Soon</Text>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 20,
    color: '#aaa',
    marginBottom: 40,
  },
  placeholder: {
    fontSize: 16,
    color: '#fff',
    opacity: 0.7,
  },
});
