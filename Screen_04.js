import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { SafeAreaView, View, FlatList, Text, StyleSheet } from 'react-native';
import Header from '../components/Header';
import Banner from '../components/Banner';
import CardItem from '../components/CardItem';
import Footer from '../components/Footer';

const Screen_04 = () => {
  const [medicines, setMedicines] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

const API_URL = "http://localhost:3000/medicines"; // hoặc URL server online

useEffect(() => {
  fetch(API_URL)
    .then(res => res.json())
    .then(data => setMedicines(data))
    .catch(err => console.error(err));
}, []);


  // useCallback: lọc theo tên
  const filterMedicines = useCallback(
    query => {
      if (!query) return medicines;
      return medicines.filter(item =>
        item.name.toLowerCase().includes(query.toLowerCase())
      );
    },
    [medicines]
  );

  // useMemo: danh sách đã lọc
  const filteredMedicines = useMemo(() => filterMedicines(searchQuery), [filterMedicines, searchQuery]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <Banner />

      <View style={styles.titleSection}>
        <View style={styles.subtitleContainer}>
          <Text style={styles.greeting}>Hi, User!</Text>
          <Text style={styles.subtitle}>Here is your online medicines list.</Text>
        </View>
      </View>

      {loading ? (
        <Text style={styles.loadingText}>Loading...</Text>
      ) : (
        <FlatList
          data={filteredMedicines}
          renderItem={({ item }) => <CardItem item={item} />}
          keyExtractor={item => item._id || item.id}
          numColumns={3}
          contentContainerStyle={styles.flatListContent}
        />
      )}

      <Footer />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fff' },
  titleSection: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: 15, paddingHorizontal: 10 },
  subtitleContainer: { flex: 1 },
  greeting: { color: '#1a73e8', fontSize: 28, fontWeight: 'bold' },
  subtitle: { fontSize: 14, color: '#555' },
  flatListContent: { padding: 10 },
  loadingText: { textAlign: 'center', marginTop: 50, fontSize: 16, color: '#888' }
});

export default Screen_04;
