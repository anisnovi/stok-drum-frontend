import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';

export default function DetailBarangKeluarScreen({ route, navigation }) {
  const { item } = route.params;

  const generatePDF = async () => {
    const html = `
     <!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8" />
    <title>Surat Jalan</title>
    <style>
      body { font-family: Arial, sans-serif; padding: 20px; }
      h2 { text-align: center; margin-bottom: 40px; }
      table { width: 100%; border-collapse: collapse; margin-bottom: 30px; }
      th, td { border: 1px solid #000; padding: 8px; text-align: left; }
      .ttd-container { display: flex; justify-content: space-between; margin-top: 50px; }
      .ttd-box { text-align: center; width: 45%; }
      .ttd-space { height: 80px; }
    </style>
  </head>
  <body>
    <h2>SURAT JALAN</h2>

    <table>
      <tr><th>Status</th><td>Drum Bekas</td></tr>
      <tr><th>Kapasitas</th><td>200 Liter</td></tr>
      <tr><th>Bahan</th><td>Besi</td></tr>
      <tr><th>Tujuan</th><td>PT. XYZ</td></tr>
      <tr><th>No Kendaraan</th><td>AB 1234 CD</td></tr>
      <tr><th>Tanggal</th><td>2025-07-21</td></tr>
      <tr><th>Qty</th><td>40</td></tr>
      <tr><th>Harga</th><td>750000</td></tr>
      <tr><th>Total</th><td>30.000.000</td></tr>
    </table>

    <div class="ttd-container">
      <div class="ttd-box">
        <p>Penerima</p>
        <div class="ttd-space"></div>
        <p>(___________________)</p>
      </div>
      <div class="ttd-box">
        <p>Pemilik</p>
        <div class="ttd-space"></div>
        <p>(___________________)</p>
      </div>
    </div>
  </body>
</html>

    `;

    const { uri } = await Print.printToFileAsync({ html });
    await Sharing.shareAsync(uri);
  };

  const handleExportPDF = () => {
    generatePDF();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Detail Barang Keluar</Text>

      <TouchableOpacity style={styles.pdfButton} onPress={handleExportPDF}>
        <Text style={styles.pdfText}>Cetak</Text>
      </TouchableOpacity>

      <View style={styles.card}>
        <Text style={styles.label}>Status Drum: <Text style={styles.value}>{item.status}</Text></Text>
        <Text style={styles.label}>Kapasitas drum: <Text style={styles.value}>{item.kapasitas} Liter</Text></Text>
        <Text style={styles.label}>Bahan Drum: <Text style={styles.value}>{item.bahan}</Text></Text>
        <Text style={styles.label}>Tujuan Kirim: <Text style={styles.value}>{item.tujuan}</Text></Text>
        <Text style={styles.label}>No. Kendaraan: <Text style={styles.value}>{item.kendaraan}</Text></Text>
        <Text style={styles.label}>Tanggal: <Text style={styles.value}>{item.tanggal}</Text></Text>
        <Text style={styles.label}>Qty: <Text style={styles.value}>{item.qty}</Text></Text>
        <Text style={styles.label}>Harga: <Text style={styles.value}>Rp{parseInt(item.harga).toLocaleString('id-ID')}</Text></Text>
        <Text style={styles.label}>Total: <Text style={styles.value}>Rp{parseInt(item.total).toLocaleString('id-ID')}</Text></Text>
      </View>

      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
        <Text style={styles.backText}>Kembali</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#AFCBFF',
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center', // Tambahkan ini untuk tengah vertikal
  },
  header: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#4A4A4A',
  },
  card: {
    backgroundColor: '#D9E8E3',
    width: '100%',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    marginBottom: 8,
    fontWeight: '500',
    color: '#333',
  },
  value: {
    fontWeight: 'normal',
    color: '#222',
  },
  pdfButton: {
    backgroundColor: '#D9E8E3',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 10,
    marginBottom: 20,
  },
  pdfText: {
    color: '#222',
    fontWeight: '500',
  },
  backButton: {
    backgroundColor: '#6DA4F7',
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 20,
  },
  backText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
