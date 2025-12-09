import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  StyleSheet,
  Platform,
} from 'react-native';

const PseudocodeScreen = ({ onBack }) => {
  const [nilaiX, setNilaiX] = useState('3');
  const [inputTerbilang, setInputTerbilang] = useState('2234');

  const kelipatanLima = generateKelipatanLima();
  const fibonacci20 = generateFibonacci(20);

  const angkaX = parseInt(nilaiX || '0', 10);
  const polaBintang = angkaX > 0 ? generatePolaBintang(angkaX) : [];

  const parsedTerbilang = parseInt(inputTerbilang || '0', 10);
  const isValidTerbilang =
    !isNaN(parsedTerbilang) &&
    parsedTerbilang >= 2000 &&
    parsedTerbilang <= 9999;

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Pressable style={styles.headerBackBtn} onPress={onBack}>
          <Text style={styles.headerBackText}>←</Text>
        </Pressable>
        <Text style={styles.headerTitle}>Jawaban Soal Pseudocode</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Soal 1 */}
        <Card
          title="Soal 1"
          subtitle="Deret kelipatan 5 dan label nilai"
        >
          <Text style={styles.cardHint}>
            Deret dari 50 sampai 100 (kelipatan 5) dan setiap angka diberi
            label: KURANG, CUKUP, BAIK, atau LUAR BIASA.
          </Text>

          <View style={styles.resultGrid}>
            {kelipatanLima.map(item => (
              <View key={item.angka} style={styles.resultRow}>
                <Text style={styles.resultNumber}>{item.angka}</Text>
                <View style={[styles.badge, getBadgeStyle(item.label)]}>
                  <Text style={styles.badgeText}>{item.label}</Text>
                </View>
              </View>
            ))}
          </View>
        </Card>

        {/* Soal 2 */}
        <Card title="Soal 2" subtitle="Deret Fibonacci (20 bilangan)">
          <Text style={styles.cardHint}>
            Deret Fibonacci ditampilkan dari indeks 0 sampai 19.
          </Text>

          <View style={styles.fibonacciContainer}>
            {fibonacci20.map((num, idx) => (
              <View key={idx} style={styles.fibonacciChip}>
                <Text style={styles.fibonacciText}>{num}</Text>
              </View>
            ))}
          </View>
        </Card>

        {/* Soal 3 */}
        <Card title="Soal 3" subtitle="Pola bintang berdasarkan nilai x">
          <Text style={styles.label}>Nilai x</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={nilaiX}
            onChangeText={setNilaiX}
            placeholder="Contoh: 3"
            placeholderTextColor="#6b7280"
          />

          <View style={styles.starPattern}>
            {polaBintang.length === 0 ? (
              <Text style={styles.emptyText}>
                Masukkan nilai x untuk melihat pola bintang.
              </Text>
            ) : (
              polaBintang.map((baris, index) => (
                <Text key={index} style={styles.starText}>
                  {baris}
                </Text>
              ))
            )}
          </View>
        </Card>

        {/* Soal 4 */}
        <Card title="Soal 4" subtitle="Terbilang variabel 4 digit (&gt; 2000)">
          <Text style={styles.label}>
            Masukkan angka 4 digit (lebih besar dari 2000)
          </Text>

          <TextInput
            style={styles.input}
            keyboardType="numeric"
            maxLength={4}
            value={inputTerbilang}
            onChangeText={setInputTerbilang}
            placeholder="Contoh: 2234"
            placeholderTextColor="#666"
          />

          {!isValidTerbilang ? (
            <Text
              style={[
                styles.terbilangText,
                { marginTop: 8, color: '#f97316', fontSize: 13 },
              ]}
            >
              Angka harus 4 digit dan lebih besar dari 2000.
              {'\n'}
              Contoh: 2234, 8500, 7001.
            </Text>
          ) : (
            <View style={[styles.terbilangRow, { marginTop: 8 }]}>
              <Text style={styles.terbilangNumber}>
                {parsedTerbilang.toLocaleString('id-ID')}
              </Text>
              <Text style={styles.terbilangText}>
                {terbilang4Digit(parsedTerbilang)}
              </Text>
            </View>
          )}
        </Card>
      </ScrollView>
    </View>
  );
};

const Card = ({ title, subtitle, children }) => (
  <View style={styles.card}>
    <View style={styles.cardHeader}>
      <View style={styles.cardNumber}>
        <Text style={styles.cardNumberText}>{title}</Text>
      </View>
      <Text style={styles.cardTitle}>{subtitle}</Text>
    </View>
    <View style={styles.cardContent}>{children}</View>
  </View>
);

function generateKelipatanLima() {
  const hasil = [];

  for (let i = 50; i <= 100; i += 5) {
    let label = '';

    if (i <= 60) label = 'KURANG';
    else if (i <= 70) label = 'CUKUP';
    else if (i <= 80) label = 'BAIK';
    else label = 'LUAR BIASA';

    hasil.push({ angka: i, label });
  }

  return hasil;
}

function generateFibonacci(n) {
  const hasil = [];

  for (let i = 0; i < n; i++) {
    if (i === 0) hasil.push(0);
    else if (i === 1) hasil.push(1);
    else hasil.push(hasil[i - 1] + hasil[i - 2]);
  }

  return hasil;
}

function generatePolaBintang(jumlahBaris) {
  const baris = [];

  for (let i = 1; i <= jumlahBaris; i++) {
    baris.push(Array(i).fill('*').join(' '));
  }

  return baris;
}

function terbilang4Digit(angka) {
  const satuan = [
    '',
    'Satu',
    'Dua',
    'Tiga',
    'Empat',
    'Lima',
    'Enam',
    'Tujuh',
    'Delapan',
    'Sembilan',
  ];

  if (angka === 0) return 'Nol';

  let hasil = '';

  const ribu = Math.floor(angka / 1000);
  const sisaRibu = angka % 1000;
  const ratus = Math.floor(sisaRibu / 100);
  const sisaRatus = sisaRibu % 100;
  const puluh = Math.floor(sisaRatus / 10);
  const satu = sisaRatus % 10;

  if (ribu > 0) {
    hasil += ribu === 1 ? 'Seribu ' : `${satuan[ribu]} Ribu `;
  }

  if (ratus > 0) {
    hasil += ratus === 1 ? 'Seratus ' : `${satuan[ratus]} Ratus `;
  }

  if (sisaRatus > 0) {
    if (sisaRatus < 10) {
      hasil += satuan[satu];
    } else if (sisaRatus < 20) {
      if (sisaRatus === 10) hasil += 'Sepuluh';
      else if (sisaRatus === 11) hasil += 'Sebelas';
      else hasil += `${satuan[satu]} Belas`;
    } else {
      hasil += `${satuan[puluh]} Puluh `;
      if (satu > 0) hasil += satuan[satu];
    }
  }

  return hasil.replace(/\s+/g, ' ').trim();
}

function getBadgeStyle(label) {
  switch (label) {
    case 'KURANG':
      return styles.badgeKurang;
    case 'CUKUP':
      return styles.badgeCukup;
    case 'BAIK':
      return styles.badgeBaik;
    case 'LUAR BIASA':
      return styles.badgeLuarBiasa;
    default:
      return {};
  }
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#fff2ef',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    justifyContent: 'space-between',
  },
  headerBackBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#111827',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerBackText: {
    color: '#e5e7eb',
    fontSize: 18,
  },
  headerTitle: {
    color: '#000000ff',
    fontSize: 16,
    fontWeight: '600',
  },
  scroll: {
    padding: 16,
    paddingBottom: 32,
  },
  sectionIntro: {
    color: '#9ca3af',
    fontSize: 13,
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#000',
    borderRadius: 14,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#1f2937',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#1f2937',
  },
  cardNumber: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: '#1d4ed8',
    marginRight: 10,
  },
  cardNumberText: {
    color: '#f9fafb',
    fontSize: 12,
    fontWeight: '600',
  },
  cardTitle: {
    color: '#f9fafb',
    fontSize: 14,
    fontWeight: '600',
    flex: 1,
  },
  cardContent: {
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 10,
  },
  cardHint: {
    color: '#9ca3af',
    fontSize: 12,
    lineHeight: 18,
  },
  label: {
    fontSize: 12,
    color: '#9ca3af',
    marginBottom: 4,
  },
  input: {
    backgroundColor: '#111827',
    borderWidth: 1,
    borderColor: '#1f2937',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    color: '#f9fafb',
    fontSize: 14,
  },
  resultGrid: {
    gap: 6,
  },
  resultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: '#111827',
  },
  resultNumber: {
    color: '#f9fafb',
    fontSize: 15,
    fontWeight: '600',
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
  },
  badgeText: {
    color: '#f9fafb',
    fontSize: 11,
    fontWeight: '600',
  },
  badgeKurang: {
    backgroundColor: '#b91c1c',
  },
  badgeCukup: {
    backgroundColor: '#b45309',
  },
  badgeBaik: {
    backgroundColor: '#1d4ed8',
  },
  badgeLuarBiasa: {
    backgroundColor: '#15803d',
  },
  fibonacciContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  fibonacciChip: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: '#111827',
  },
  fibonacciText: {
    color: '#f9fafb',
    fontSize: 13,
  },
  starPattern: {
    backgroundColor: '#030712',
    borderRadius: 10,
    padding: 10,
    marginTop: 6,
  },
  starText: {
    color: '#60a5fa',
    fontSize: 15,
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
  },
  emptyText: {
    color: '#9ca3af',
    fontSize: 13,
  },
  terbilangRow: {
    backgroundColor: '#030712',
    borderRadius: 10,
    padding: 10,
    marginTop: 6,
  },
  terbilangNumber: {
    color: '#60a5fa',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  terbilangText: {
    color: '#e5e7eb',
    fontSize: 14,
    lineHeight: 20,
  },
});

export default PseudocodeScreen;
