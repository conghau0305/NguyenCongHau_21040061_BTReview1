import React, { useState } from 'react';
import { View, TextInput, Image, StyleSheet } from 'react-native';

const Header = () => {
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <View style={styles.headerContainer}>
      <View style={styles.header}>
        <View style={[styles.searchBox, searchFocused && styles.inputContainerFocused]}>
          <Image source={require('../assets/anh01.png')} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search here..."
            value={searchQuery}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            onChangeText={setSearchQuery}
          />
        </View>
        <View style={styles.logoBackground}>
          <Image source={require('../assets/anh02.png')} style={styles.logoicon} />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: { padding: 20 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  logoBackground: {
    width: 30,
    height: 30,
    borderRadius: 25,
    backgroundColor: '#007BFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 15
  },
  logoicon: { width: 15, height: 15 },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 10,
    alignItems: 'center',
    marginLeft: 10,
    borderWidth: 1,
    borderColor: '#ccc'
  },
  inputContainerFocused: { borderColor: '#1f1f1f' },
  searchInput: { flex: 1, backgroundColor: 'transparent', marginLeft: 10 },
  searchIcon: { width: 20, height: 20 }
});

export default Header;
