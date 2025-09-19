import React, { useState } from 'react';
import { StyleSheet, SafeAreaView, FlatList, View, TouchableOpacity, Text } from 'react-native';
import Header from '../components/Header';
import Banner from '../components/Banner';
import Card from '../components/CardItem';
import Footer from '../components/Footer';

const medicines = [
  {
    id: '1',
    name: 'Amoxicilin',
    price: '$199.99',
    star: '4.9',
    description: 'Use to treat',
    image: require('../assets/anh04.png'),
  },
  {
    id: '2',
    name: 'Paracetamol',
    price: '$199.99',
    star: '4.9',
    description: 'Use to treat',
    image: require('../assets/anh05.png'),
  },
  {
    id: '3',
    name: 'Ibuprotein',
    price: '$199.99',
    star: '4.9',
    description: 'Use to treat',
    image: require('../assets/anh07.png'),
  },
  {
    id: '4',
    name: 'Antifungal',
    price: '$199.99',
    star: '4.9',
    description: 'Use to treat',
    image: require('../assets/anh08.png'),
  },
  {
    id: '5',
    name: 'Antifungal',
    price: '$199.99',
    star: '4.9',
    description: 'Use to treat',
    image: require('../assets/anh08.png'),
  },
  {
    id: '6',
    name: 'Antifungal',
    price: '$199.99',
    star: '4.9',
    description: 'Use to treat',
    image: require('../assets/anh08.png'),
  },
];

const Screen_01 = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Header
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          searchFocused={searchFocused}
          setSearchFocused={setSearchFocused}
        />
        <Banner />
          <View style={styles.titleSection}>
            <View style={styles.subtitleContainer}>
            <Text style={styles.greeting2}>This is Screen 1</Text>
              <Text style={styles.greeting}>Hello, User!</Text>
              <Text style={styles.subtitle}>We have some additional suggestions for you.</Text>
            </View>
            <TouchableOpacity>
              <Text style={styles.seeAll}>See All →</Text>
            </TouchableOpacity>
          </View>
        <FlatList
          data={medicines}
          renderItem={({ item }) => <Card item={item} />}
          keyExtractor={(item) => item.id}
          numColumns={3}
          contentContainerStyle={styles.flatListContent}
        />
        <Footer />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  flatListContent: {
    padding: 10,
  },
  titleSection: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  subtitleContainer: { flex: 1, marginRight: 10 },
  greeting: { color: '#1a73e8', fontSize: 28, fontWeight: 'bold' },
  greeting2: { color: '#1a73e8', fontSize: 20, fontWeight: 'bold' },
  subtitle: { fontSize: 13, color: '#555' },
  seeAll: { color: '#1a73e8', fontSize: 14 },
});

export default Screen_01;