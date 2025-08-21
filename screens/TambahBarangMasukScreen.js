import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import DateTimePicker from "@react-native-community/datetimepicker";
import { Ionicons } from "@expo/vector-icons";

export default function TambahBarangMasukScreen({ navigation }) {
  const [form, setForm] = useState({
    status: "",
    kapasitas: "",
    bahan: "",
    supplier: "",
    keterangan: "",
    tanggal: "",
    qty: "",
    harga: "",
    total: "",
  });

  const [showDate, setShowDate] = useState(false);

  const handleChange = (key, value) => {
    if (key === "harga") {
      value = value.replace(/\D/g, ""); // hilangkan non-digit (misal "Rp" dan titik)
    }

    setForm((prev) => {
      const updatedForm = { ...prev, [key]: value };

      if (key === "qty" || key === "harga") {
        const qty = parseInt(updatedForm.qty) || 0;
        const harga = parseInt(updatedForm.harga) || 0;
        const total = qty * harga;
        updatedForm.total = total.toString();
      }

      return updatedForm;
    });
  };

  const formatRupiah = (value) => {
    if (!value) return "Rp 0";
    const number = parseInt(value.toString().replace(/\D/g, ""));
    if (isNaN(number)) return "Rp 0";
    return "Rp " + number.toLocaleString("id-ID");
  };

  const handleDateChange = (event, selectedDate) => {
    setShowDate(false);
    if (selectedDate) {
      const dateStr = selectedDate.toISOString().split("T")[0];
      handleChange("tanggal", dateStr);
    }
  };

  const validateForm = () => {
    for (let key in form) {
      if (form[key] === "") {
        Alert.alert("Validasi Gagal", `Kolom ${key} tidak boleh kosong`);
        return false;
      }
    }
    return true;
  };

  const isFormValid = () => {
    const requiredFields = [
      "status",
      "kapasitas",
      "bahan",
      "supplier",
      "tanggal",
      "qty",
      "harga",
    ];
    for (let field of requiredFields) {
      if (!form[field]) {
        return false;
      }
    }
    return true;
  };

  const handleSimpan = () => {
    if (!isFormValid()) {
      Alert.alert("Validasi Gagal", "Harap lengkapi semua field");
      return;
    }

    const dataToSend = {
      ...form,
      qty: parseInt(form.qty),
      harga: parseInt(form.harga),
      total: parseInt(form.total),
      keterangan: form.keterangan || "",
    };

    console.log("📤 Kirim data:", dataToSend);

    fetch("http://192.168.0.116:3000/api/barang-masuk", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dataToSend),
    })
      .then(async (res) => {
        const text = await res.text();
        console.log("📥 Respon server:", text);
        const json = JSON.parse(text);
        if (!res.ok) throw new Error(json.message);
        Alert.alert("Sukses", json.message);
        navigation.goBack();
      })
      .catch((err) => {
        console.error("Gagal simpan:", err.message);
        Alert.alert("Error", err.message);
      });
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.label}>Kondisi Drum :</Text>
      <Picker
        selectedValue={form.status}
        onValueChange={(val) => handleChange("status", val)}
        style={styles.picker}
      >
        <Picker.Item label="Pilih Status" value="" />
        <Picker.Item label="Drum Baru" value="Drum Baru" />
        <Picker.Item label="Drum Bekas" value="Drum Bekas" />
        <Picker.Item label="Drum Tandon" value="Drum Tandon" />
      </Picker>

      <Text style={styles.label}>Kapasitas Drum :</Text>
      <Picker
        selectedValue={form.kapasitas}
        onValueChange={(val) => handleChange("kapasitas", val)}
        style={styles.picker}
      >
        <Picker.Item label="Pilih Kapasitas" value="" />
        <Picker.Item label="200 Liter" value="200 Liter" />
        <Picker.Item label="150 Liter" value="150 Liter" />
        <Picker.Item label="1000 Liter" value="1000 Liter" />
      </Picker>

      <Text style={styles.label}>Bahan Drum :</Text>
      <Picker
        selectedValue={form.bahan}
        onValueChange={(val) => handleChange("bahan", val)}
        style={styles.picker}
      >
        <Picker.Item label="Pilih Bahan" value="" />
        <Picker.Item label="Plastik" value="Plastik" />
        <Picker.Item label="Besi" value="Besi" />
        <Picker.Item label="Aluminium" value="Aluminium" />
      </Picker>

      <Text style={styles.label}>Supplier :</Text>
      <TextInput
        style={styles.input}
        value={form.supplier}
        onChangeText={(val) => handleChange("supplier", val)}
      />

      <Text style={styles.label}>Keterangan :</Text>
      <TextInput
        style={styles.input}
        value={form.keterangan}
        onChangeText={(val) => handleChange("keterangan", val)}
      />

      <Text style={styles.label}>Tanggal :</Text>
      {showDate && (
        <DateTimePicker
          value={form.tanggal ? new Date(form.tanggal) : new Date()}
          mode="date"
          display="default"
          onChange={handleDateChange}
        />
      )}
      <TouchableOpacity
        style={styles.dateInput}
        onPress={() => setShowDate(true)}
      >
        <Ionicons
          name="calendar"
          size={20}
          color="white"
          style={{ marginRight: 10 }}
        />
        <Text style={{ color: "white" }}>
          {form.tanggal || "Pilih Tanggal"}
        </Text>
      </TouchableOpacity>

      <Text style={styles.label}>Qty :</Text>
      <TextInput
        style={styles.input}
        value={form.qty}
        onChangeText={(val) => handleChange("qty", val)}
        keyboardType="numeric"
      />

      <Text style={styles.label}>Harga :</Text>
      <TextInput
        style={styles.input}
        value={formatRupiah(form.harga)}
        onChangeText={(val) => handleChange("harga", val.replace(/\D/g, ""))}
        keyboardType="numeric"
      />

      <Text style={styles.label}>Total :</Text>
      <TextInput
        style={styles.input}
        value={formatRupiah(form.total)}
        editable={false}
      />

      <TouchableOpacity style={styles.button} onPress={handleSimpan}>
        <Text style={styles.buttonText}>Simpan</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#AFCBFA",
    padding: 20,
    flex: 1,
  },
  picker: {
    backgroundColor: "#888",
    color: "white",
    borderRadius: 5,
    marginBottom: 10,
  },
  label: {
    fontWeight: "bold",
    marginBottom: 5,
    marginTop: 10,
  },
  input: {
    backgroundColor: "#888",
    color: "white",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 5,
  },
  button: {
    backgroundColor: "#6DA4F7",
    padding: 15,
    borderRadius: 10,
    marginTop: 30,
    alignItems: "center",
  },
  buttonText: {
    fontWeight: "bold",
    color: "black",
    fontSize: 16,
  },
  dateInput: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#888",
    color: "white",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 5,
  },
});
