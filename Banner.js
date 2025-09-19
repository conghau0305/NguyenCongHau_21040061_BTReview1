import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

const Banner = () => {
  return (
    <View style={styles.bannerContainer}>
      <Image source={require('../assets/anh03.png')} style={styles.banner} />
      <View style={styles.bannerContent}>
        <Text style={styles.bannerTitle}>Free Consultation</Text>
        <Text style={styles.bannerText}>
          Feel free to consult with one of our experienced {'\n'} doctors for personalized advice.
        </Text>
        <TouchableOpacity style={styles.roundButton}></TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  bannerContainer: { position: 'relative', width: '100%', height: 150, marginBottom: 20 },
  banner: { width: '100%', height: '100%', resizeMode: 'cover' },
  bannerContent: { position: 'absolute', bottom: 10, left: 20 },
  bannerTitle: { color: '#fff', fontSize: 16, fontWeight: 'bold', textAlign: 'left' },
  bannerText: { color: '#fff', fontSize: 12, marginVertical: 5 },
  roundButton: {
    position: 'absolute',
    bottom: 10,
    right: -100,
    width: 40,
    height: 40,
    borderRadius: 25,
    backgroundColor: '#007BFF',
    alignItems: 'center',
    justifyContent: 'center'
  }
});

export default Banner;
