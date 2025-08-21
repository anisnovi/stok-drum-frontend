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

export default function TambahBarangScreen({ navigation }) {
  const [nama, setNama] = useState("");
  const [satuan, setSatuan] = useState("");
  const [qty, setQty] = useState("");
  const [kapasitas, setKapasitas] = useState("");
  const [bahan, setBahan] = useState("");
  const [keterangan, setKeterangan] = useState("");

  const handleSimpan = () => {
    if (!nama || !satuan || !qty || !kapasitas || !bahan) {
      Alert.alert("Validasi", "Semua field harus diisi!");
      return;
    }

    const data = {
      nama,
      satuan,
      qty,
      kapasitas,
      bahan,
      keterangan,
    };

    fetch("http://192.168.0.116:3000/api/barang", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
      .then(async (res) => {
        const json = await res.json();
        if (res.status === 201) {
          Alert.alert("Sukses", "Data berhasil disimpan!");
          navigation.goBack();
        } else {
          Alert.alert("Gagal", json.message || "Gagal menyimpan data");
        }
      })
      .catch((error) => {
        console.error("Gagal kirim data:", error);
        Alert.alert("Error", "Gagal terhubung ke server.");
      });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Status Drum :</Text>
      <View style={styles.pickerWrapper}>
        <Picker selectedValue={nama} onValueChange={(value) => setNama(value)}>
          <Picker.Item label="Pilih Drum" value="" />
          <Picker.Item label="Drum Baru" value="Drum Baru" />
          <Picker.Item label="Drum Bekas" value="Drum Bekas" />
          <Picker.Item label="Tandon" value="Tandon" />
        </Picker>
      </View>

      <Text style={styles.label}>Satuan :</Text>
      <TextInput style={styles.input} value={satuan} onChangeText={setSatuan} />

      <Text style={styles.label}>Qty :</Text>
      <TextInput
        style={styles.input}
        value={qty}
        onChangeText={setQty}
        keyboardType="numeric"
      />

      <Text style={styles.label}>Kapasitas drum :</Text>
      <View style={styles.pickerWrapper}>
        <Picker
          selectedValue={kapasitas}
          onValueChange={(value) => setKapasitas(value)}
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
          selectedValue={bahan}
          onValueChange={(value) => setBahan(value)}
        >
          <Picker.Item label="Pilih Bahan" value="" />
          <Picker.Item label="Plastik" value="Plastik" />
          <Picker.Item label="Besi" value="Besi" />
          <Picker.Item label="Tandon" value="Tandon" />
        </Picker>
      </View>

      <Text style={styles.label}>Keterangan</Text>
      <TextInput
        style={styles.input}
        value={keterangan}
        onChangeText={setKeterangan}
      />

      <TouchableOpacity style={styles.button} onPress={handleSimpan}>
        <Text style={styles.buttonText}>Simpan</Text>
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
