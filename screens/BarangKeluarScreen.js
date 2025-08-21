import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

export default function BarangKeluarScreen({ navigation }) {
  const [data, setData] = useState([]);

  const loadData = () => {
    fetch("http://192.168.0.116:3000/api/barang-keluar")
      .then((res) => res.json())
      .then((json) => setData(json))
      .catch((err) => {
        console.error("Gagal ambil data:", err);
        Alert.alert("Error", "Gagal mengambil data dari server");
      });
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", loadData);
    return unsubscribe;
  }, [navigation]);

  const handleHapus = (id) => {
    Alert.alert("Konfirmasi", "Yakin mau hapus data?", [
      { text: "Batal", style: "cancel" },
      {
        text: "Hapus",
        style: "destructive",
        onPress: () => {
          fetch(`http://192.168.0.116:3000/api/barang-keluar/${id}`, {
            method: "DELETE",
          })
            .then((res) => {
              if (res.ok) {
                Alert.alert("Berhasil", "Data berhasil dihapus");
                loadData();
              } else {
                throw new Error("Gagal hapus");
              }
            })
            .catch((err) => {
              console.error(err);
              Alert.alert("Error", "Gagal menghapus data");
            });
        },
      },
    ]);
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate("DetailBarangKeluar", { item })}
    >
      <View style={{ flex: 1 }}>
        <Text style={styles.status}>{item.status}</Text>
        <Text>Qty: {item.qty}</Text>
        <Text>Total: Rp{parseInt(item.total).toLocaleString("id-ID")}</Text>
      </View>
      <TouchableOpacity
        onPress={() => handleHapus(item.id)}
        style={styles.hapusButton}
      >
        <Text style={{ color: "white" }}>Hapus</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 16 }}
        ListEmptyComponent={
          <Text style={{ textAlign: "center" }}>Data kosong</Text>
        }
      />

      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate("TambahBarangKeluar")}
      >
        <MaterialCommunityIcons name="plus" size={28} color="#6DA4F7" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#6DA4F7" },
  card: {
    backgroundColor: "#D9E8E3",
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
    flexDirection: "row",
    alignItems: "center",
  },
  status: { fontWeight: "bold", fontSize: 16, marginBottom: 4 },
  hapusButton: {
    backgroundColor: "#e74c3c",
    padding: 8,
    borderRadius: 6,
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
    elevation: 4,
  },
});
