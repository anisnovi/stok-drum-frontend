import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useFocusEffect } from "@react-navigation/native";

export default function BarangMasukScreen({ navigation }) {
  const [barangMasuk, setBarangMasuk] = useState([]);

  // Tambahkan di handle klik item:
  const handleDetail = (item) => {
    navigation.navigate("DetailBarangMasuk", { item });
  };

  const handleTambah = () => {
    navigation.navigate("TambahBarangMasuk");
  };

  // Ambil data dari backend setiap kali screen difokuskan kembali
  useFocusEffect(
    useCallback(() => {
      fetch("http://192.168.0.116:3000/api/barang-masuk")
        .then((res) => res.json())
        .then((data) => setBarangMasuk(data))
        .catch((err) => {
          console.error("Gagal fetch barang masuk:", err);
        });
    }, [])
  );

  const handleHapus = (id) => {
    fetch(`http://192.168.0.116:3000/api/barang-masuk/${id}`, {
      method: "DELETE",
    })
      .then(async (res) => {
        const text = await res.text();
        try {
          const data = JSON.parse(text);
          alert(data.message || "Berhasil dihapus");
          setBarangMasuk((prev) => prev.filter((item) => item.id !== id));
        } catch {
          // Kalau bukan JSON, tampilkan textnya saja (mungkin error HTML)
          console.error("Response bukan JSON:", text);
          alert("Gagal menghapus data");
        }
      })
      .catch((err) => {
        console.error("Gagal hapus:", err);
        alert("Gagal menghapus data");
      });
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity onPress={() => handleDetail(item)} style={styles.card}>
      <View style={styles.cardText}>
        <Text style={styles.status}>{item.status}</Text>
        <Text>Qty: {item.qty}</Text>
        <Text>Total: Rp {item.total}</Text>
      </View>
      <View style={styles.cardAction}>
        <TouchableOpacity
          style={styles.hapusButton}
          onPress={() => handleHapus(item.id)}
        >
          <Text style={styles.hapusText}>Hapus</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={barangMasuk}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 16 }}
      />

      {/* Tombol tambah (+) */}
      <TouchableOpacity style={styles.fab} onPress={handleTambah}>
        <MaterialCommunityIcons name="plus" size={28} color="#6DA4F7" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#6DA4F7",
  },
  card: {
    backgroundColor: "#D9E8E3",
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cardText: {
    flex: 1,
  },
  status: {
    fontWeight: "bold",
    fontSize: 16,
    marginBottom: 4,
  },
  kapasitas: {
    fontSize: 14,
    color: "#333",
  },
  cardAction: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  hapusButton: {
    backgroundColor: "#9DB7E8",
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 4,
    marginRight: 6,
  },
  hapusText: {
    color: "#fff",
    fontWeight: "bold",
  },
  fab: {
    position: "absolute",
    right: 20,
    bottom: 20,
    backgroundColor: "white",
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    borderColor: "#6DA4F7",
    borderWidth: 2,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
});
