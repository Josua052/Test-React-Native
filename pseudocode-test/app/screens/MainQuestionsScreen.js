import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Pressable,
  TextInput,
  ActivityIndicator,
  Platform,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import SHA256 from 'crypto-js/sha256';

const MainQuestionsScreen = ({ onBack }) => {
  // Soal 1–2: JSON array & label
  const infoArray = [
    { id: 1, nama: 'Belajar React Native', kategori: 'Pemrograman' },
    { id: 2, nama: 'Mengerjakan Tugas Kuliah', kategori: 'Produktivitas' },
    { id: 3, nama: 'Ngopi Santai', kategori: 'Hiburan' },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const currentInfo = infoArray[currentIndex];

  const gantiLabel = () => {
    setCurrentIndex(prev =>
      prev + 1 >= infoArray.length ? 0 : prev + 1,
    );
  };

  // Soal 3–6: HTTP, tabel, hapus data/key
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const fetchPosts = async () => {
    try {
      setLoading(true);
      setErrorMsg('');

      const res = await fetch(
        'https://jsonplaceholder.typicode.com/posts',
      );
      const json = await res.json();
      console.log('Response dari API /posts:', json);

      setPosts(json.slice(0, 10));
    } catch (err) {
      console.log('Error fetch posts:', err);
      setErrorMsg('Gagal mengambil data dari API.');
    } finally {
      setLoading(false);
    }
  };

  const hapusSatuData = id => {
    setPosts(prev => prev.filter(item => item.id !== id));
  };

  const hapusKeyBody = () => {
    setPosts(prev =>
      prev.map(item => {
        const { body, ...sisanya } = item;
        return sisanya;
      }),
    );
  };

  // Soal 7: hashing SHA256
  const [firstName, setFirstName] = useState('ken');
  const [hashString, setHashString] = useState('');
  const [hashResult, setHashResult] = useState('');

  const handleGenerateHash = () => {
    const now = new Date();
    const dd = String(now.getDate()).padStart(2, '0');
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const yyyy = now.getFullYear();

    const base = `${dd}${mm}${yyyy}${firstName.toLowerCase()}priaifabula`;
    const sha = SHA256(base).toString();

    console.log('String yang di-hash:', base);
    console.log('Hasil SHA256:', sha);

    setHashString(base);
    setHashResult(sha);
  };

  // Soal 9: login + AsyncStorage
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loggedInUser, setLoggedInUser] = useState(null);
  const [loginLoading, setLoginLoading] = useState(true);

  useEffect(() => {
    const loadLoginState = async () => {
      try {
        const storedUser = await AsyncStorage.getItem('username');
        const storedPass = await AsyncStorage.getItem('password');

        if (storedUser && storedPass) {
          setLoggedInUser(storedUser);
        }
      } catch (err) {
        console.log('Gagal membaca AsyncStorage:', err);
      } finally {
        setLoginLoading(false);
      }
    };

    loadLoginState();
  }, []);

  const handleLogin = async () => {
    if (!username || !password) {
      alert('Username dan password wajib diisi.');
      return;
    }

    try {
      await AsyncStorage.setItem('username', username);
      await AsyncStorage.setItem('password', password);
      setLoggedInUser(username);
    } catch (err) {
      console.log('Gagal menyimpan ke AsyncStorage:', err);
    }
  };

  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem('username');
      await AsyncStorage.removeItem('password');
    } catch (err) {
      console.log('Gagal menghapus AsyncStorage:', err);
    } finally {
      setLoggedInUser(null);
      setUsername('');
      setPassword('');
    }
  };

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        {onBack ? (
          <Pressable style={styles.headerBackBtn} onPress={onBack}>
            <Text style={styles.headerBackText}>←</Text>
          </Pressable>
        ) : (
          <View style={{ width: 36 }} />
        )}

        <Text style={styles.headerTitle}>Jawaban Soal Utama</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.sectionIntro}>
          Soal 10–11 (API backend) dibuat terpisah menggunakan Node.js +
          Express.
        </Text>

        {/* Soal 1–2 */}
        <Card
          title="Soal 1–2"
          subtitle="JSON array dan label yang berubah sesuai data"
        >
          <View style={styles.jsonPreview}>
            {infoArray.map((info, idx) => (
              <View key={info.id} style={styles.jsonItem}>
                <Text style={styles.jsonKey}>#{idx + 1}</Text>
                <Text style={styles.jsonValue}>{info.nama}</Text>
                <View style={styles.jsonTag}>
                  <Text style={styles.jsonTagText}>{info.kategori}</Text>
                </View>
              </View>
            ))}
          </View>

          <View style={styles.currentLabelBox}>
            <Text style={styles.currentLabelTitle}>
              Data yang sedang aktif
            </Text>
            <Text style={styles.currentLabelValue}>
              {currentInfo.nama}
            </Text>
            <Text style={styles.currentLabelCategory}>
              Kategori: {currentInfo.kategori}
            </Text>
          </View>

          <Pressable style={styles.primaryButton} onPress={gantiLabel}>
            <Text style={styles.primaryButtonText}>Ganti data aktif</Text>
          </Pressable>
        </Card>

        {/* Soal 3–6 */}
        <Card
          title="Soal 3–6"
          subtitle="HTTP request, tabel, hapus data, hapus key 'body'"
        >
          <Text style={styles.cardHint}>
            Data diambil dari endpoint public jsonplaceholder dan
            ditampilkan maksimal 10 baris. Setiap baris bisa dihapus, dan
            field body bisa dihapus dari seluruh data.
          </Text>

          <Pressable style={styles.primaryButton} onPress={fetchPosts}>
            <Text style={styles.primaryButtonText}>
              {loading
                ? 'Sedang mengambil data...'
                : 'Ambil data dari API'}
            </Text>
          </Pressable>

          {loading && (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="small" color="#60a5fa" />
              <Text style={styles.loadingText}>Mohon tunggu...</Text>
            </View>
          )}

          {errorMsg ? (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>{errorMsg}</Text>
            </View>
          ) : null}

          {posts.length > 0 && (
            <View style={styles.tableContainer}>
              <PostsTable posts={posts} onDelete={hapusSatuData} />

              <Pressable
                style={styles.secondaryButton}
                onPress={hapusKeyBody}
              >
                <Text style={styles.secondaryButtonText}>
                  Hapus field "body" dari semua baris
                </Text>
              </Pressable>
            </View>
          )}

          {posts.length === 0 && !loading && !errorMsg && (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>
                Belum ada data yang ditampilkan. Tekan tombol di atas
                untuk mengambil data contoh.
              </Text>
            </View>
          )}
        </Card>

        {/* Soal 7 */}
        <Card
          title="Soal 7"
          subtitle="Fungsi hashing SHA256 sesuai format soal"
        >
          <Text style={styles.cardHint}>
            Format string yang di-hash:{' '}
            <Text style={{ fontWeight: '600', color: '#e5e7eb' }}>
              ddmmyyyy + namaDepan (lowercase) + "pria" + "ifabula"
            </Text>
            .
          </Text>

          <Text style={styles.label}>Nama depan</Text>
          <TextInput
            style={styles.input}
            value={firstName}
            onChangeText={setFirstName}
            placeholder="contoh: ken"
            placeholderTextColor="#6b7280"
          />

          <Pressable
            style={styles.primaryButton}
            onPress={handleGenerateHash}
          >
            <Text style={styles.primaryButtonText}>
              Hitung hash SHA256
            </Text>
          </Pressable>

          {hashString ? (
            <View style={styles.hashResult}>
              <View style={styles.hashSection}>
                <Text style={styles.hashLabel}>String input</Text>
                <Text style={styles.hashValue}>{hashString}</Text>
              </View>

              <View style={styles.hashSection}>
                <Text style={styles.hashLabel}>Hasil SHA256</Text>
                <Text style={[styles.hashValue, styles.hashOutput]}>
                  {hashResult}
                </Text>
              </View>
            </View>
          ) : null}
        </Card>

        {/* Soal 8 */}
        <Card
          title="Soal 8"
          subtitle="Penjelasan proses debugging testdebug.html"
        >
          <DebuggingExplanation />
        </Card>

        {/* Soal 9 */}
        <Card
          title="Soal 9"
          subtitle="Halaman login sederhana dengan AsyncStorage"
        >
          <Text style={styles.cardHint}>
            Mensimulasikan localStorage di browser dengan AsyncStorage di
            React Native. Username &amp; password disimpan dan dibaca
            kembali.
          </Text>

          {loginLoading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="small" color="#60a5fa" />
              <Text style={styles.loadingText}>
                Mengecek status login tersimpan...
              </Text>
            </View>
          ) : !loggedInUser ? (
            <LoginForm
              username={username}
              password={password}
              onUsernameChange={setUsername}
              onPasswordChange={setPassword}
              onLogin={handleLogin}
            />
          ) : (
            <LoggedInView
              username={loggedInUser}
              onLogout={handleLogout}
            />
          )}
        </Card>
      </ScrollView>
    </View>
  );
};

/* ===== Komponen Reusable ===== */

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

const PostsTable = ({ posts, onDelete }) => (
  <View style={styles.table}>
    {posts.map(post => (
      <View key={post.id} style={styles.tableCard}>
        <View style={styles.tableCardHeader}>
          <Text style={styles.tableCardId}>ID: {post.id}</Text>
          <Pressable
            style={styles.deleteBtn}
            onPress={() => onDelete(post.id)}
          >
            <Text style={styles.deleteBtnText}>Hapus</Text>
          </Pressable>
        </View>

        <Text style={styles.tableCardTitle} numberOfLines={2}>
          {post.title}
        </Text>

        {post.body && (
          <Text style={styles.tableCardBody} numberOfLines={3}>
            {post.body}
          </Text>
        )}
      </View>
    ))}
  </View>
);

const LoginForm = ({
  username,
  password,
  onUsernameChange,
  onPasswordChange,
  onLogin,
}) => (
  <View style={styles.loginForm}>
    <Text style={styles.label}>Username</Text>
    <TextInput
      style={styles.input}
      value={username}
      onChangeText={onUsernameChange}
      placeholder="masukkan username"
      placeholderTextColor="#6b7280"
    />

    <Text style={[styles.label, { marginTop: 12 }]}>Password</Text>
    <TextInput
      style={styles.input}
      value={password}
      onChangeText={onPasswordChange}
      placeholder="masukkan password"
      placeholderTextColor="#6b7280"
      secureTextEntry
    />

    <Pressable style={styles.primaryButton} onPress={onLogin}>
      <Text style={styles.primaryButtonText}>Login</Text>
    </Pressable>
  </View>
);

const LoggedInView = ({ username, onLogout }) => (
  <View style={styles.loggedInContainer}>
    <View style={styles.welcomeBox}>
      <Text style={styles.welcomeText}>Selamat datang,</Text>
      <Text style={styles.welcomeUser}>{username}</Text>
    </View>

    <Pressable style={styles.logoutButton} onPress={onLogout}>
      <Text style={styles.logoutButtonText}>Logout</Text>
    </Pressable>
  </View>
);

const DebuggingExplanation = () => {
  const steps = [
    '1. Saya mulai dengan membuka file testdebug.html di Chrome, lalu menekan F12 dan memilih tab Console untuk melihat pesan error JavaScript yang muncul.',
    '2. Di Console muncul error pertama: "Uncaught SyntaxError: Unexpected token \'{\' (testdebug.html:24:5)". Ini berarti ada tanda { yang muncul di tempat yang tidak semestinya di sekitar baris 24. Setelah saya cek, ternyata salah satu objek di rawData.attributes tidak dipisahkan dengan koma. Saya menambahkan tanda koma (,) di akhir objek "case.CountryOfContract" sebelum objek berikutnya.',
    '3. Setelah koma saya tambahkan, halaman saya reload. Error pertama hilang, tapi muncul error baru: "Uncaught SyntaxError: Invalid or unexpected token (testdebug.html:429:20)". Baris 429 menunjuk ke field "case.life[0].product[0].benefit[10].amount" yang penulisan key "amount"-nya tidak benar sehingga string-nya dianggap tidak selesai.',
    '4. Di bagian tersebut saya perbaiki penulisan key menjadi "amount" (pakai tanda kutip) dan memastikan format objeknya masih valid. Di dekat situ juga ada field "case.life[0].product[0].benefit[12].amount" yang valueAsString-nya kosong, sehingga struktur JSON jadi tidak sah. Bagian ini saya isi dengan nilai angka (misalnya 1) supaya datanya kembali valid.',
    '5. Setelah semua error syntax di data beres, Console menampilkan error baru di fungsi compareDeep2. Di dalam fungsi itu ada properti b.attributes, padahal di data aslinya hanya ada attribute. Saya ganti menjadi b.attribute. Lalu di dalam for loop ada penulisan cleanA[] yang keliru, saya ubah menjadi cleanA[i] dan menyesuaikan cara mengambil angka dari hasil match.',
    '6. Di bagian akhir compareDeep2 sebelumnya ada pemanggilan compare(tmpStra), padahal fungsi compare butuh dua parameter untuk dibandingkan. Karena saya sudah punya tmpIgA dan tmpIgB (string attribute yang sudah dibersihkan dari indeks array), pemanggilannya saya ubah menjadi compare(tmpIgA, tmpIgB).',
    '7. Setelah semua perbaikan dilakukan, saya reload halaman sekali lagi. Console sudah tidak menampilkan error, dan ketika tombol "Try it" saya klik, fungsi myFunction() berjalan normal dan hasil sort dari rawData.attributes tampil di Console.',
  ];

  return (
    <View style={styles.debugSteps}>
      {steps.map((step, idx) => (
        <View key={idx} style={styles.debugStep}>
          <Text style={styles.debugStepText}>{step}</Text>
        </View>
      ))}
    </View>
  );
};

/* ===== Styles ===== */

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

  primaryButton: {
    backgroundColor: '#1d4ed8',
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 6,
  },
  primaryButtonText: {
    color: '#f9fafb',
    fontSize: 14,
    fontWeight: '600',
  },
  secondaryButton: {
    backgroundColor: '#111827',
    paddingVertical: 8,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  secondaryButtonText: {
    color: '#f9fafb',
    fontSize: 13,
    fontWeight: '500',
  },

  jsonPreview: {
    gap: 6,
    marginTop: 6,
  },
  jsonItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#030712',
    borderRadius: 10,
    padding: 8,
    gap: 6,
  },
  jsonKey: {
    color: '#60a5fa',
    fontSize: 12,
    fontWeight: '600',
  },
  jsonValue: {
    flex: 1,
    color: '#f9fafb',
    fontSize: 13,
  },
  jsonTag: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
    backgroundColor: '#111827',
  },
  jsonTagText: {
    color: '#9ca3af',
    fontSize: 11,
  },

  currentLabelBox: {
    marginTop: 10,
    backgroundColor: '#030712',
    borderRadius: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: '#1d4ed8',
  },
  currentLabelTitle: {
    color: '#9ca3af',
    fontSize: 11,
    marginBottom: 4,
  },
  currentLabelValue: {
    color: '#f9fafb',
    fontSize: 15,
    fontWeight: '600',
  },
  currentLabelCategory: {
    color: '#60a5fa',
    fontSize: 13,
    marginTop: 2,
  },

  table: {
    marginTop: 10,
    gap: 8,
  },
  tableCard: {
    backgroundColor: '#030712',
    borderRadius: 10,
    padding: 10,
  },
  tableCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  tableCardId: {
    color: '#60a5fa',
    fontSize: 12,
    fontWeight: '600',
  },
  deleteBtn: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
    backgroundColor: '#b91c1c',
  },
  deleteBtnText: {
    color: '#f9fafb',
    fontSize: 11,
    fontWeight: '600',
  },
  tableCardTitle: {
    color: '#f9fafb',
    fontSize: 14,
    fontWeight: '600',
  },
  tableCardBody: {
    color: '#9ca3af',
    fontSize: 12,
    marginTop: 4,
  },
  tableContainer: {
    marginTop: 4,
  },

  hashResult: {
    marginTop: 10,
    gap: 8,
  },
  hashSection: {
    backgroundColor: '#030712',
    borderRadius: 10,
    padding: 10,
  },
  hashLabel: {
    color: '#9ca3af',
    fontSize: 11,
    marginBottom: 4,
  },
  hashValue: {
    color: '#f9fafb',
    fontSize: 13,
  },
  hashOutput: {
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
    fontSize: 12,
  },

  debugSteps: {
    gap: 8,
    marginTop: 4,
  },
  debugStep: {
    backgroundColor: '#030712',
    borderRadius: 8,
    padding: 8,
  },
  debugStepText: {
    color: '#e5e7eb',
    fontSize: 13,
    lineHeight: 18,
  },

  loginForm: {
    marginTop: 6,
    gap: 4,
  },
  loggedInContainer: {
    gap: 10,
    marginTop: 6,
  },
  welcomeBox: {
    backgroundColor: '#030712',
    borderRadius: 10,
    padding: 12,
  },
  welcomeText: {
    color: '#9ca3af',
    fontSize: 13,
  },
  welcomeUser: {
    color: '#f9fafb',
    fontSize: 16,
    fontWeight: '600',
    marginTop: 2,
  },
  logoutButton: {
    backgroundColor: '#111827',
    paddingVertical: 8,
    borderRadius: 10,
    alignItems: 'center',
  },
  logoutButtonText: {
    color: '#f9fafb',
    fontSize: 13,
    fontWeight: '500',
  },

  loadingContainer: {
    alignItems: 'center',
    marginTop: 10,
    gap: 4,
  },
  loadingText: {
    color: '#9ca3af',
    fontSize: 12,
  },
  errorContainer: {
    marginTop: 10,
    backgroundColor: '#451a1a',
    borderRadius: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: '#b91c1c',
  },
  errorText: {
    color: '#fecaca',
    fontSize: 13,
  },
  emptyContainer: {
    marginTop: 10,
  },
  emptyText: {
    color: '#9ca3af',
    fontSize: 13,
  },
});

export default MainQuestionsScreen;
