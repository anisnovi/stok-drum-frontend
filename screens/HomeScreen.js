import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <MaterialCommunityIcons name="account-circle" size={60} color="white" />
        <Text style={styles.headerText}>Selamat Datang{"\n"}Administrator</Text>
      </View>

      {/* Menu Grid */}
      <View style={styles.menuGrid}>
        <TouchableOpacity style={styles.menuBox} onPress={() => navigation.navigate('Barang')}>
          <MaterialCommunityIcons name="dropbox" size={40} color="#00FFFF" />
          <Text style={styles.menuText}>Barang</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuBox} onPress={() => navigation.navigate('Laporan')}>
          <MaterialCommunityIcons name="file-document" size={40} color="#00FFFF" />
          <Text style={styles.menuText}>Laporan</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuBox} onPress={() => navigation.navigate('BarangMasuk')}>
          <MaterialCommunityIcons name="cube-send" size={40} color="#00FFFF" />
          <Text style={styles.menuText}>Barang Masuk</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuBox} onPress={() => navigation.navigate('BarangKeluar')}>
          <MaterialCommunityIcons name="cube-outline" size={40} color="#00FFFF" />
          <Text style={styles.menuText}>Barang Keluar</Text>
        </TouchableOpacity>
      </View>

      {/* Logout */}
      <TouchableOpacity style={styles.logoutButton} onPress={() => navigation.replace('Login')}>
          <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#6DA4F7',
    alignItems: 'center',
    paddingTop: 60,
  },
  header: {
    backgroundColor: '#2B2D8F',
    width: '90%',
    borderRadius: 20,
    alignItems: 'center',
    paddingVertical: 20,
    marginBottom: 30,
  },
  headerText: {
    fontSize: 20,
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 10,
  },
  menuGrid: {
    width: '90%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 40,
  },
  menuBox: {
    backgroundColor: '#2B2D8F',
    width: '47%',
    aspectRatio: 1,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 10,
  },
  menuText: {
    marginTop: 8,
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  logoutButton: {
    backgroundColor: '#1E005C',
    paddingVertical: 12,
    paddingHorizontal: 60,
    borderRadius: 10,
  },
  logoutText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
