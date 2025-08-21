import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Alert,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";

export default function BarangScreen({ navigation }) {
  const [barang, setBarang] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const reloadData = () => {
    setLoading(true);
    fetch("http://192.168.0.116:3000/api/barang")
      .then((res) => res.json())
      .then((data) => setBarang(data))
      .catch((err) => Alert.alert("Error", "Gagal mengambil data barang"))
      .finally(() => setLoading(false));
  };

  // Panggil reloadData saat layar fokus
  useFocusEffect(
    useCallback(() => {
      reloadData();
    }, [])
  );

  const handleEdit = (item) => {
    navigation.navigate("EditBarang", { item });
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
        <Text style={styles.nama}>{item.nama}</Text>
        <View>
          <TouchableOpacity onPress={() => handleEdit(item)}>
            <Text style={styles.editBtn}>Edit</Text>
          </TouchableOpacity>
        </View>
      </View>
      <Text style={styles.detail}>Satuan: {item.satuan}</Text>
      <Text style={styles.detail}>Qty: {item.qty}</Text>
      <Text style={styles.detail}>Kapasitas: {item.kapasitas}</Text>
      <Text style={styles.detail}>Bahan drum: {item.bahan}</Text>
      <Text style={styles.detail}>Keterangan: {item.keterangan}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.headerCustom}>
        <Text style={styles.headerTitle}>Input Drum</Text>
      </View>

      <TextInput
        style={styles.searchBar}
        placeholder="Pencarian....."
        placeholderTextColor="#777"
        value={search}
        onChangeText={setSearch}
      />

      {loading ? (
        <Text style={{ textAlign: "center", marginTop: 20 }}>
          Memuat data...
        </Text>
      ) : (
        <FlatList
          data={barang.filter((b) =>
            b.nama.toLowerCase().includes(search.toLowerCase())
          )}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}

      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.buttonText}>Kembali</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("TambahBarang")}
        >
          <Text style={styles.buttonText}>Tambah</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// styles tetap seperti sebelumnya
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#6DA4F7",
    padding: 16,
  },
  headerCustom: {
    backgroundColor: "#6DA4F7",
    paddingTop: 50,
    paddingBottom: 10,
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "black",
  },
  searchBar: {
    backgroundColor: "#f0f0f0",
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontStyle: "italic",
    marginBottom: 12,
    fontSize: 16,
  },
  card: {
    backgroundColor: "#DCEEF9",
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
  },
  nama: {
    fontWeight: "bold",
    fontSize: 16,
    marginBottom: 4,
  },
  detail: {
    fontSize: 14,
    color: "#333",
  },
  editBtn: {
    color: "white",
    backgroundColor: "#6897F3",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 4,
    marginBottom: 4,
    textAlign: "center",
  },
  hapusBtn: {
    color: "white",
    backgroundColor: "#6897F3",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 4,
    textAlign: "center",
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    marginTop: 12,
  },
  button: {
    backgroundColor: "#C7D7FF",
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 20,
  },
  buttonText: {
    fontWeight: "bold",
    fontSize: 16,
  },
});
