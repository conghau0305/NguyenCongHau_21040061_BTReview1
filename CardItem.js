import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

const CardItem = ({ item }) => {
  return (
    <View style={styles.card}>
      <Image
        source={typeof item.image === 'string' ? { uri: item.image } : item.image}
        style={styles.image}
      />
      <Text style={styles.name}>{item.name}</Text>
      <View style={styles.priceStarContainer}>
        <Text style={styles.price}>{item.price}</Text>
        <Text style={styles.star}>{item.star}</Text>
      </View>
      <Text style={styles.description}>{item.description}</Text>
      <TouchableOpacity>
        <Text style={styles.readMore}>Read More →</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    margin: 5,
    padding: 10,
    borderRadius: 8,
    backgroundColor: '#f5f5f5',
    alignItems: 'flex-start'
  },
  image: { width: 155, height: 100, borderRadius: 8 },
  name: { fontSize: 14, fontWeight: 'bold' },
  priceStarContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 5,
    marginTop: 5
  },
  price: { fontSize: 14, color: '#1a73e8' },
  star: { fontSize: 14, color: '#f1c40f' },
  description: { fontSize: 12, color: '#888', marginVertical: 4 },
  readMore: { color: '#1a73e8', fontWeight: 'bold' }
});

export default CardItem;
