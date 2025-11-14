import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Image, ScrollView, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RootStackParamList } from '../../AppNavigator';

// ✅ Buat tipe navigasi stack (biar TypeScript ngerti tujuan screen yang bisa dinavigasi)
type HomeNavigationProp = StackNavigationProp<RootStackParamList>;

// ✅ Tipe data destination dari API
interface Destination {
  id: string;
  name: string;
  image: string;
  description: string;
  rating: number;
  createdAt: string;
}

export default function Home() {
  const navigation = useNavigation<HomeNavigationProp>(); // ✅ Hook buat pindah halaman
  const [liked, setLiked] = useState<{ [key: string]: boolean }>({}); // ✅ Simpan state like per destinasi
  const [apiDestinations, setApiDestinations] = useState<Destination[]>([]); // ✅ State untuk data destinations dari API
  const [loading, setLoading] = useState(true); // ✅ State untuk loading

  // ✅ Fetch data dari API
  useEffect(() => {
    fetchDestinations();
  }, []);

  const fetchDestinations = async () => {
    try {
      const response = await fetch('https://6916bee8a7a34288a27e3785.mockapi.io/destinations');
      const data = await response.json();
      setApiDestinations(data);
    } catch (error) {
      console.error('Error fetching destinations:', error);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Fungsi buat toggle ikon hati
  const toggleLike = (id: string | number) => {
    setLiked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* ================= HEADER ================= */}
        <View style={styles.header}>
          {/* Nama user */}
          <View>
            <Text style={styles.greeting}>Hello,</Text>
            <Text style={styles.name}>Ali Tampz</Text>
          </View>

          {/* Tombol notifikasi / wishlist */}
          <TouchableOpacity style={styles.heartButton}>
            <Ionicons name="heart" size={22} color="#fff" />
            {/* Badge angka kecil di pojok kanan atas */}
            <View style={styles.badge}>
              <Text style={styles.badgeText}>19</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* ================= BANNER PROMO ================= */}
        <View style={styles.banner}>
          <Text style={styles.bannerText}>Plan Your Summer!</Text>
          {/* Tombol panah kecil ke kanan */}
          <TouchableOpacity style={styles.bannerButton}>
            <Ionicons name="arrow-forward" size={20} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* ================= SEARCH BAR ================= */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBox}>
            <Ionicons name="search" size={20} color="#9CA3AF" />
            <TextInput placeholder="Search destination..." placeholderTextColor="#9CA3AF" style={styles.searchInput} />
          </View>

          {/* Tombol filter (ikon gear) */}
          <TouchableOpacity style={styles.filterButton}>
            <Ionicons name="options" size={22} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* ================= SECTION TITLE ================= */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Popular Destination</Text>
          <Text style={styles.viewAll}>{apiDestinations.length} destinations</Text>
        </View>

        {/* Loading indicator */}
        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#044884ff" />
            <Text style={styles.loadingText}>Loading destinations...</Text>
          </View>
        ) : (
          // ✅ List destinations dari API
          apiDestinations.map((dest) => (
            <TouchableOpacity
              key={dest.id}
              style={styles.card}
              activeOpacity={0.9}
              onPress={() => {
                navigation.navigate('DetailExample', {
                  id: dest.id,
                  name: dest.name,
                  description: dest.description,
                  rating: dest.rating,
                  image: dest.image,
                });
              }}
            >
              {/* Gambar destinasi dari API */}
              <Image source={{ uri: dest.image }} style={styles.cardImage} />

              {/* Tombol hati di kanan atas gambar */}
              <TouchableOpacity style={styles.likeButton} onPress={() => toggleLike(dest.id)}>
                <Ionicons name={liked[dest.id] ? 'heart' : 'heart-outline'} size={22} color={liked[dest.id] ? '#EF4444' : '#fff'} />
              </TouchableOpacity>

              {/* Overlay hitam transparan di bawah gambar */}
              <View style={styles.cardBottom}>
                <View style={styles.cardInfo}>
                  {/* Baris rating */}
                  <View style={styles.cardTopRow}>
                    <View style={styles.ratingRow}>
                      <Ionicons name="star" size={14} color="#FCD34D" />
                      <Text style={styles.cardRating}>{dest.rating}</Text>
                    </View>
                  </View>

                  {/* Nama tempat & description */}
                  <Text style={styles.cardTitle}>{dest.name}</Text>
                  <Text style={styles.cardDescription} numberOfLines={2}>
                    {dest.description}
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  // ================= STYLE =================
  container: {
    flex: 1,
    backgroundColor: '#F9F6F1', // warna latar keseluruhan
  },

  // ====== HEADER ======
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 10,
  },
  greeting: {
    fontSize: 20,
    color: '#6B7280',
  },
  name: {
    fontSize: 26,
    fontWeight: '700',
    color: '#1F2937',
  },
  heartButton: {
    backgroundColor: '#044884ff', // warna oranye
    padding: 10,
    borderRadius: 20,
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: 5,
    right: 4,
    backgroundColor: '#1F2937',
    borderRadius: 10,
    paddingHorizontal: 4,
  },
  badgeText: {
    color: '#fff',
    fontSize: 10,
  },

  // ====== BANNER ======
  banner: {
    backgroundColor: '#044884ff',
    margin: 20,
    borderRadius: 20,
    padding: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bannerText: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '700',
    maxWidth: 200,
  },
  bannerButton: {
    backgroundColor: '#fff3',
    padding: 10,
    borderRadius: 10,
  },

  // ====== SEARCH ======
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 20,
    gap: 10,
  },
  searchBox: {
    flex: 1,
    backgroundColor: '#F5F3EE',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchInput: {
    marginLeft: 8,
    fontSize: 14,
    color: '#374151',
    flex: 1,
  },
  filterButton: {
    backgroundColor: '#1F2937',
    padding: 12,
    borderRadius: 12,
  },

  // ====== SECTION ======
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
  },
  viewAll: {
    fontSize: 14,
    color: '#9CA3AF',
  },

  // ====== CARD ======
  card: {
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 20,
    overflow: 'hidden',
    position: 'relative',
  },
  cardImage: {
    width: '100%',
    height: 200,
  },
  likeButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderRadius: 20,
    padding: 8,
  },
  cardBottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  cardInfo: {
    flexDirection: 'column',
    gap: 4,
  },
  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  cardLocation: {
    color: '#fff',
    fontSize: 14,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 'auto',
    gap: 4,
  },
  cardTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  cardRating: {
    color: '#fff',
    fontSize: 14,
  },
  cardPrice: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  cardDescription: {
    color: '#fff',
    fontSize: 13,
    opacity: 0.9,
    marginTop: 4,
  },

  // ====== USER CARDS ======
  loadingContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 14,
    color: '#6B7280',
  },
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginBottom: 12,
    padding: 16,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  userAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 16,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  userDate: {
    fontSize: 13,
    color: '#6B7280',
  },
});
