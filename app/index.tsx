import { useRouter } from 'expo-router';
import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';

export default function LandingScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.brand}>MOODMORI</Text>
        
        <View style={styles.glassCard}>
          <Text style={styles.title}>How are you feeling today?</Text>
          <Text style={styles.subtitle}>Nurture your emotions, grow with nature.</Text>
          
          <Pressable 
            style={({ pressed }) => [
              styles.button,
              pressed && { opacity: 0.7 }
            ]} 
            onPress={() => router.push('/checkin/emotion')}
          >
            <Text style={styles.buttonText}>Enter</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212' },
  content: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  brand: { color: '#FFFFFF', fontSize: 14, letterSpacing: 4, position: 'absolute', top: 60, opacity: 0.6 },
  glassCard: { 
    width: '100%', 
    padding: 40, 
    borderRadius: 32, 
    backgroundColor: 'rgba(255, 255, 255, 0.03)', 
    borderWidth: 1, 
    borderColor: 'rgba(255, 255, 255, 0.08)', 
    alignItems: 'center' 
  },
  title: { fontSize: 24, fontWeight: '600', color: '#FFFFFF', textAlign: 'center', marginBottom: 12 },
  subtitle: { fontSize: 15, color: '#888', textAlign: 'center', marginBottom: 40 },
  button: { backgroundColor: '#FFFFFF', paddingVertical: 18, width: '100%', borderRadius: 16, alignItems: 'center' },
  buttonText: { color: '#000', fontWeight: '700', fontSize: 16 },
});
