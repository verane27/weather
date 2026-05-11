import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function SavedScreen() {
  return (
    <LinearGradient
      colors={['#1c1c2e', '#2d2d44']}
      style={styles.container}
    >
      <View style={styles.content}>
        <Text style={styles.title}>Saved Cities</Text>
        <Text style={styles.placeholder}>Saved Cities Screen - Coming Soon</Text>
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
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
  },
  placeholder: {
    fontSize: 16,
    color: '#fff',
    opacity: 0.7,
  },
});
