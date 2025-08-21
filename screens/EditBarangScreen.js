import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { Picker } from "@react-native-picker/picker";

export default function EditBarangScreen({ route, navigation }) {
  const { item } = route.params || {};

  if (!item) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Data barang tidak ditemukan.</Text>
      </View>
    );
  }

  const [form, setForm] = useState({
    nama: item.nama || "",
    satuan: item.satuan || "",
    qty: String(item.qty || ""), // qty sebagai string untuk TextInput
    kapasitas: item.kapasitas || "",
    bahan: item.bahan || "",
    keterangan: item.keterangan || "",
  });

  const handleChange = (field, value) => {
    setForm({ ...form, [field]: value });
  };

  const handleUpdate = () => {
    fetch(`http://192.168.0.116:3000/api/barang/${item.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        qty: parseInt(form.qty), // pastikan qty dikirim sebagai angka
      }),
    })
      .then((res) => res.json())
      .then((json) => {
        Alert.alert("Sukses", "Barang berhasil diperbarui");
        navigation.goBack();
      })
      .catch((err) => {
        console.error("Gagal update:", err);
        Alert.alert("Error", "Gagal update barang");
      });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Status Drum :</Text>
      <View style={styles.pickerWrapper}>
        <Picker
          selectedValue={form.nama}
          onValueChange={(value) => handleChange("nama", value)}
        >
          <Picker.Item label="Pilih Drum" value="" />
          <Picker.Item label="Drum Baru" value="Drum Baru" />
          <Picker.Item label="Drum Bekas" value="Drum Bekas" />
          <Picker.Item label="Tandon" value="Tandon" />
        </Picker>
      </View>

      <Text style={styles.label}>Satuan :</Text>
      <TextInput
        style={styles.input}
        value={form.satuan}
        onChangeText={(v) => handleChange("satuan", v)}
      />

      <Text style={styles.label}>Qty :</Text>
      <TextInput
        style={styles.input}
        value={form.qty}
        onChangeText={(v) => handleChange("qty", v)}
        keyboardType="numeric"
      />

      <Text style={styles.label}>Kapasitas drum :</Text>
      <View style={styles.pickerWrapper}>
        <Picker
          selectedValue={form.kapasitas}
          onValueChange={(value) => handleChange("kapasitas", value)}
        >
          <Picker.Item label="Pilih Kapasitas" value="" />
          <Picker.Item label="150 Liter" value="150 Liter" />
          <Picker.Item label="200 Liter" value="200 Liter" />
          <Picker.Item label="1000 Liter" value="1000 Liter" />
        </Picker>
      </View>

      <Text style={styles.label}>Bahan drum :</Text>
      <View style={styles.pickerWrapper}>
        <Picker
          selectedValue={form.bahan}
          onValueChange={(value) => handleChange("bahan", value)}
        >
          <Picker.Item label="Pilih Bahan" value="" />
          <Picker.Item label="Plastik" value="Plastik" />
          <Picker.Item label="Besi" value="Besi" />
          <Picker.Item label="Tandon" value="Tandon" />
        </Picker>
      </View>

      <Text style={styles.label}>Keterangan :</Text>
      <TextInput
        style={styles.input}
        value={form.keterangan}
        onChangeText={(v) => handleChange("keterangan", v)}
      />

      <TouchableOpacity style={styles.button} onPress={handleUpdate}>
        <Text style={styles.buttonText}>Simpan Perubahan</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#A5C9FF",
    padding: 20,
  },
  label: {
    fontWeight: "bold",
    marginTop: 10,
    marginBottom: 4,
    color: "#333",
  },
  input: {
    backgroundColor: "#888",
    color: "#fff",
    padding: 10,
    borderRadius: 6,
  },
  pickerWrapper: {
    backgroundColor: "#888",
    borderRadius: 6,
    marginBottom: 8,
  },
  button: {
    backgroundColor: "#6997F2",
    marginTop: 20,
    paddingVertical: 14,
    borderRadius: 20,
    alignItems: "center",
  },
  buttonText: {
    fontWeight: "bold",
    fontSize: 18,
    color: "#000",
  },
});
