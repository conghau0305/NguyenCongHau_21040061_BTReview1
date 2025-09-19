import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';

const Footer = () => {
  const navItems = [
    { label: 'Home', icon: require('../assets/anh09.png') },
    { label: 'Explore', icon: require('../assets/anh10.png') },
    { label: 'My Cart', icon: require('../assets/anh11.png') },
    { label: 'Hospital', icon: require('../assets/anh12.png') },
    { label: 'Support', icon: require('../assets/anh13.png') },
    { label: 'Profile', icon: require('../assets/anh14.png') },
  ];

  return (
    <View style={styles.bottomNav}>
      {navItems.map((item, index) => (
        <TouchableOpacity key={index} style={styles.navItem}>
          <Image source={item.icon} style={styles.navicon} />
          <Text style={styles.navLabel}>{item.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  bottomNav: { flexDirection: 'row', justifyContent: 'space-around', padding: 25 },
  navItem: { alignItems: 'center' },
  navLabel: { color: 'black', fontSize: 10, marginTop: 4 },
  navicon: { width: 20, height: 20 }
});

export default Footer;
