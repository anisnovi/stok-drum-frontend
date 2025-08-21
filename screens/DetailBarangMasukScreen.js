import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

export default function DetailBarangMasukScreen({ route, navigation }) {
  const { item } = route.params;

  const formatRupiah = (value) => {
    return 'Rp ' + parseInt(value, 10).toLocaleString('id-ID');
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.innerContent}>
          <Text style={styles.title}>Detail Barang Masuk</Text>
          <View style={styles.card}>
            <Text style={styles.label}>Status Drum: <Text style={styles.value}>{item.status_drum}</Text></Text>
            <Text style={styles.label}>Kapasitas Drum: <Text style={styles.value}>{item.kapasitas_drum}</Text></Text>
            <Text style={styles.label}>Bahan Drum: <Text style={styles.value}>{item.bahan_drum}</Text></Text>
            <Text style={styles.label}>Supplier: <Text style={styles.value}>{item.supplier}</Text></Text>
            <Text style={styles.label}>Keterangan: <Text style={styles.value}>{item.keterangan}</Text></Text>
            <Text style={styles.label}>Tanggal: <Text style={styles.value}>{item.tanggal}</Text></Text>
            <Text style={styles.label}>Qty: <Text style={styles.value}>{item.qty}</Text></Text>
            <Text style={styles.label}>Harga: <Text style={styles.value}>{formatRupiah(item.harga)}</Text></Text>
            <Text style={styles.label}>Total: <Text style={styles.value}>{formatRupiah(item.qty * item.harga)}</Text></Text>
          </View>

          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.button}>
            <Text style={styles.buttonText}>Kembali</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#AFC8F5',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  innerContent: {
    width: '100%',
    alignItems: 'center',
  },
  title: {
    textAlign: 'center',
    fontSize: 18,
    marginBottom: 16,
    fontWeight: 'bold',
    color: '#333',
    backgroundColor: '#7FB2FF',
    padding: 10,
    borderRadius: 5,
    width: '100%',
  },
  card: {
    backgroundColor: '#D3E3E3',
    padding: 20,
    borderRadius: 15,
    marginBottom: 30,
    width: '100%',
  },
  label: {
    fontSize: 16,
    marginBottom: 10,
    fontWeight: '500',
  },
  value: {
    fontWeight: 'normal',
    color: '#333',
  },
  button: {
    backgroundColor: '#4682B4',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
    width: '100%',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
});
