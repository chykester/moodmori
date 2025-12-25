import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

// We will define the emotions directly here for now to stop the "Red 1" error
enum LocalEmotion {
  OKAY = 'OKAY',
  ENERGIZED = 'ENERGIZED',
  CALM = 'CALM',
  WORRIED = 'WORRIED',
  SAD = 'SAD',
  ANNOYED = 'ANNOYED',
  STRESSED = 'STRESSED',
  TIRED = 'TIRED',
}

const EMOTIONS = [
  { id: LocalEmotion.OKAY, label: 'Okay', color: '#B0BEC5' },
  { id: LocalEmotion.ENERGIZED, label: 'Energized', color: '#FFD54F' },
  { id: LocalEmotion.CALM, label: 'Calm', color: '#81C784' },
  { id: LocalEmotion.WORRIED, label: 'Worried', color: '#64B5F6' },
  { id: LocalEmotion.SAD, label: 'Sad', color: '#9575CD' },
  { id: LocalEmotion.ANNOYED, label: 'Annoyed', color: '#E57373' },
  { id: LocalEmotion.STRESSED, label: 'Stressed', color: '#FF8A65' },
  { id: LocalEmotion.TIRED, label: 'Tired', color: '#A1887F' },
];

export default function EmotionSelection() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>How are you feeling?</Text>
        
        <View style={styles.grid}>
          {EMOTIONS.map((item) => (
            <Pressable 
              key={item.id}
              style={styles.card}
              onPress={() => router.push('/checkin/tags')}
            >
              <View style={[styles.orb, { backgroundColor: item.color }]} />
              <Text style={styles.label}>{item.label}</Text>
            </Pressable>
          ))}
        </View>

        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backText}>Go Back</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212' },
  scrollContent: { padding: 24, alignItems: 'center' },
  title: { fontSize: 24, fontWeight: '600', color: '#FFF', marginTop: 40, marginBottom: 32 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', width: '100%' },
  card: { 
    width: '48%', 
    backgroundColor: 'rgba(255,255,255,0.05)', 
    padding: 24, 
    borderRadius: 24, 
    marginBottom: 16, 
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)'
  },
  orb: { width: 40, height: 40, borderRadius: 20, marginBottom: 12 },
  label: { color: '#FFF', fontSize: 16, fontWeight: '500' },
  backButton: { marginTop: 20, padding: 20 },
  backText: { color: '#888', fontSize: 14, letterSpacing: 1 }
});
