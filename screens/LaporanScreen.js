import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from "react-native";

export default function StokDrumScreen() {
  const [mode, setMode] = useState("masuk"); // 'masuk' atau 'keluar'
  const [form, setForm] = useState({
    status: "",
    kapasitas: "",
    tanggal: new Date().toISOString().slice(0, 10), // yyyy-mm-dd
    qty: "",
    harga: "",
  });
  const [laporan, setLaporan] = useState(null);
  const [searchQuery, setSearchQuery] = useState(""); // 🔍 state pencarian

  // Fetch laporan dari backend
  const fetchLaporan = () => {
    fetch("http://192.168.0.116:3000/api/laporan")
      .then((res) => res.json())
      .then((json) => setLaporan(json))
      .catch((err) => console.error("Gagal ambil data laporan:", err));
  };

  useEffect(() => {
    fetchLaporan();
  }, []);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    if (!form.status || !form.kapasitas || !form.qty || !form.harga) {
      Alert.alert("Error", "Harap isi semua field!");
      return;
    }
    const url =
      mode === "masuk"
        ? "http://192.168.0.116:3000/api/barang-masuk"
        : "http://192.168.0.116:3000/api/barang-keluar";

    fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        qty: Number(form.qty),
        harga: Number(form.harga),
        tanggal: form.tanggal,
      }),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Gagal menyimpan data");
        return res.json();
      })
      .then(() => {
        Alert.alert("Sukses", `Data barang ${mode} berhasil disimpan`);
        setForm({
          status: "",
          kapasitas: "",
          tanggal: new Date().toISOString().slice(0, 10),
          qty: "",
          harga: "",
        });
        fetchLaporan();
      })
      .catch((err) => {
        console.error(err);
        Alert.alert("Error", "Gagal menyimpan data");
      });
  };

  // 🔍 Filter laporan berdasarkan searchQuery
  const filterData = (data) => {
    if (!searchQuery) return data;
    return data.filter(
      (item) =>
        item.status?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.kapasitas?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.tanggal?.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.modeSwitch}>
        <TouchableOpacity
          style={[styles.modeButton, mode === "masuk" && styles.activeMode]}
          onPress={() => setMode("masuk")}
        >
          <Text style={styles.modeText}>Barang Masuk</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.modeButton, mode === "keluar" && styles.activeMode]}
          onPress={() => setMode("keluar")}
        >
          <Text style={styles.modeText}>Barang Keluar</Text>
        </TouchableOpacity>
      </View>

      {/* 🔍 Input pencarian */}
      <TextInput
        style={styles.searchInput}
        placeholder="Cari berdasarkan status, kapasitas, atau tanggal..."
        value={searchQuery}
        onChangeText={setSearchQuery}
      />

      <View style={styles.laporanContainer}>
        <Text style={styles.laporanHeader}>Laporan Stok Drum</Text>
        {laporan ? (
          <>
            <Text style={styles.subHeader}>Sisa Stok:</Text>
            <Text>• Drum Baru: {laporan.sisa?.drumBaru || 0}</Text>
            <Text>• Drum Bekas: {laporan.sisa?.drumBekas || 0}</Text>
            <Text>• Tandon: {laporan.sisa?.tandon || 0}</Text>
          </>
        ) : (
          <Text>Loading laporan...</Text>
        )}
      </View>

      <View style={styles.laporanContainer}>
        <Text style={styles.laporanHeader}>Laporan Rinci Drum</Text>
        {laporan ? (
          <>
            {mode === "masuk" ? (
              <>
                <Text style={styles.subHeader}>Total Barang Masuk:</Text>
                <Text>• Drum Baru: {laporan.detailMasuk?.drumBaru || 0}</Text>
                <Text>• Drum Bekas: {laporan.detailMasuk?.drumBekas || 0}</Text>
                <Text>• Tandon: {laporan.detailMasuk?.tandon || 0}</Text>

                <Text style={styles.subHeader}>Detail Barang Masuk:</Text>
                {filterData(laporan.laporanMasuk).map((item, idx) => (
                  <View key={idx} style={styles.itemCard}>
                    <Text>Status: {item.status}</Text>
                    <Text>Kapasitas: {item.kapasitas}</Text>
                    <Text>Tanggal: {item.tanggal}</Text>
                    <Text>Qty: {item.qty}</Text>
                    <Text>Harga: {item.harga}</Text>
                  </View>
                ))}
              </>
            ) : (
              <>
                <Text style={styles.subHeader}>Total Barang Keluar:</Text>
                <Text>• Drum Baru: {laporan.detailKeluar?.drumBaru || 0}</Text>
                <Text>
                  • Drum Bekas: {laporan.detailKeluar?.drumBekas || 0}
                </Text>
                <Text>• Tandon: {laporan.detailKeluar?.tandon || 0}</Text>

                <Text style={styles.subHeader}>Detail Barang Keluar:</Text>
                {filterData(laporan.laporanKeluar).map((item, idx) => (
                  <View key={idx} style={styles.itemCard}>
                    <Text>Status: {item.status}</Text>
                    <Text>Kapasitas: {item.kapasitas}</Text>
                    <Text>Tanggal: {item.tanggal}</Text>
                    <Text>Qty: {item.qty}</Text>
                    <Text>Harga: {item.harga}</Text>
                  </View>
                ))}
              </>
            )}
          </>
        ) : (
          <Text>Loading laporan...</Text>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: "#AFCBFA", flexGrow: 1 },
  modeSwitch: { flexDirection: "row", marginBottom: 20 },
  modeButton: {
    flex: 1,
    backgroundColor: "#ccc",
    padding: 12,
    borderRadius: 6,
    marginHorizontal: 5,
    alignItems: "center",
  },
  activeMode: { backgroundColor: "#6DA4F7" },
  modeText: { fontWeight: "bold", color: "#000" },
  searchInput: {
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 10,
    marginBottom: 15,
  },
  laporanContainer: {
    marginTop: 20,
    backgroundColor: "#DCE6E3",
    borderRadius: 10,
    padding: 12,
  },
  laporanHeader: { fontWeight: "bold", fontSize: 18, marginBottom: 10 },
  subHeader: { fontWeight: "bold", marginTop: 15, marginBottom: 5 },
  itemCard: {
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
});
