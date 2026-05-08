import { View, Text, StyleSheet, Platform } from 'react-native';

export default function Home() {
  const platform = detectPlatform();

  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>ThreeStores</Text>
      <Text style={styles.platform}>Running on: {platform}</Text>
      <Text style={styles.note}>
        One Expo codebase. Ships to App Store, Google Play, and Microsoft Store.
      </Text>
    </View>
  );
}

function detectPlatform(): string {
  if (typeof window !== 'undefined' && (window as any).shell?.platform) {
    return `Electron / ${(window as any).shell.platform} (Microsoft Store)`;
  }
  if (Platform.OS === 'web') return 'Web';
  return Platform.OS === 'ios' ? 'iOS (App Store)' : Platform.OS === 'android' ? 'Android (Google Play)' : Platform.OS;
}

const styles = StyleSheet.create({
  wrap: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32, gap: 12 },
  title: { fontSize: 28, fontWeight: '800' },
  platform: { fontSize: 16, color: '#444' },
  note: { fontSize: 13, color: '#666', textAlign: 'center', marginTop: 12 },
});
