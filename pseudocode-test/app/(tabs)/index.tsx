import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';

const HomeScreen: React.FC = () => {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.title}>Jawaban Tugas React Native</Text>
          
        </View>

        {/* CARD SOAL PSEUDOCODE */}
        <Pressable
          style={styles.card}
          onPress={() => router.push('/pseudocode')}
        >
          <Text style={styles.cardSection}>Bagian 1</Text>
          <Text style={styles.cardTitle}>Soal Pseudocode</Text>
          <Text style={styles.cardDesc}>
            Kelipatan 5, Fibonacci, pola bintang, dan terbilang 4 digit.
          </Text>
        </Pressable>

        {/* CARD SOAL UTAMA */}
        <Pressable style={styles.card} onPress={() => router.push('/utama')}>
          <Text style={styles.cardSection}>Bagian 2</Text>
          <Text style={styles.cardTitle}>Soal Utama</Text>
          <Text style={styles.cardDesc}>
            JSON, HTTP request, tabel data, hashing, debugging, dan login.
          </Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#fff2ef',
  },
  container: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 32,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 28,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#000000ff',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: '#9ca3af',
  },
  card: {
    backgroundColor: '#020617',
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#111827',
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 10,
    elevation: 4,
  },
  cardSection: {
    fontSize: 13,
    color: '#60a5fa',
    marginBottom: 4,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#f9fafb',
    marginBottom: 6,
  },
  cardDesc: {
    fontSize: 14,
    color: '#9ca3af',
    lineHeight: 20,
  },
});

export default HomeScreen;
