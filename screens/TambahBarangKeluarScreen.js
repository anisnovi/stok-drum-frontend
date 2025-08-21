import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { DateTimePickerAndroid } from "@react-native-community/datetimepicker";
import { Picker } from "@react-native-picker/picker";

export default function TambahBarangKeluarScreen({ navigation }) {
  const [form, setForm] = useState({
    status: "",
    kapasitas: "",
    bahan: "",
    tujuan: "",
    kendaraan: "",
    tanggal: new Date(),
    qty: "",
    harga: "",
    total: "",
  });

  const showDatePicker = () => {
    DateTimePickerAndroid.open({
      value: form.tanggal,
      mode: "date",
      is24Hour: true,
      onChange: (event, selectedDate) => {
        if (selectedDate) {
          handleChange("tanggal", selectedDate);
        }
      },
    });
  };

  const formatRupiah = (value) => {
    if (!value) return "Rp 0";
    const number = parseInt(value.replace(/\D/g, ""));
    if (isNaN(number)) return "Rp 0";
    return "Rp " + number.toLocaleString("id-ID");
  };

  const handleChange = (field, value) => {
    setForm((prev) => {
      const updated = { ...prev, [field]: value };
      if (field === "qty" || field === "harga") {
        const qty = parseInt(field === "qty" ? value : updated.qty || 0);
        const harga = parseInt(field === "harga" ? value : updated.harga || 0);
        const total = qty * harga;
        updated.total = isNaN(total) ? "" : total.toString();
      }
      return updated;
    });
  };

  const handleSimpan = () => {
    // Validasi sederhana
    if (!form.status || !form.kapasitas || !form.qty || !form.harga) {
      Alert.alert("Error", "Isi semua data wajib!");
      return;
    }

    fetch("http://192.168.0.116:3000/api/barang-keluar", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        tanggal: form.tanggal.toISOString().split("T")[0],
      }),
    })
      .then(async (res) => {
        const json = await res.json();
        if (!res.ok) throw new Error(json.message || "Gagal menyimpan");
        Alert.alert("Sukses", "Barang keluar berhasil disimpan");
        navigation.goBack();
      })
      .catch((err) => {
        console.error(err);
        Alert.alert("Error", "Gagal menyimpan data");
      });
  };

  const loadData = () => {
    fetch("http://192.168.0.116:3000/api/barang-keluar")
      .then(async (res) => {
        const text = await res.text();
        console.log("Response status:", res.status);
        console.log("Response text:", text); // cek apa isi response sebenarnya
        try {
          const json = JSON.parse(text);
          setData(json);
        } catch (e) {
          console.error("JSON parse error:", e);
          alert("Gagal parsing data, cek console log");
        }
      })
      .catch((err) => {
        console.error("Gagal ambil data:", err);
      });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>Status Drum :</Text>
      <Picker
        selectedValue={form.status}
        onValueChange={(val) => handleChange("status", val)}
        style={styles.picker}
      >
        <Picker.Item label="Pilih Drum" value="" />
        <Picker.Item label="Drum Baru" value="Drum Baru" />
        <Picker.Item label="Drum Bekas" value="Drum Bekas" />
        <Picker.Item label="Tandon" value="Tandon" />
      </Picker>

      <Text style={styles.label}>Kapasitas drum :</Text>
      <Picker
        selectedValue={form.kapasitas}
        onValueChange={(val) => handleChange("kapasitas", val)}
        style={styles.picker}
      >
        <Picker.Item label="Pilih Kapasitas Drum" value="" />
        <Picker.Item label="150 Liter" value="150 Liter" />
        <Picker.Item label="200 Liter" value="200 Liter" />
        <Picker.Item label="1000 Liter" value="1000 Liter" />
      </Picker>

      <Text style={styles.label}>Bahan Drum :</Text>
      <Picker
        selectedValue={form.bahan}
        onValueChange={(val) => handleChange("bahan", val)}
        style={styles.picker}
      >
        <Picker.Item label="Pilih Jenis Drum" value="" />
        <Picker.Item label="Plastik" value="Plastik" />
        <Picker.Item label="Besi" value="Besi" />
        <Picker.Item label="Tandon" value="Tandon" />
      </Picker>

      <Text style={styles.label}>Tujuan Kirim:</Text>
      <TextInput
        style={styles.input}
        value={form.tujuan}
        onChangeText={(v) => handleChange("tujuan", v)}
      />

      <Text style={styles.label}>No Kendaraan :</Text>
      <TextInput
        style={styles.input}
        value={form.kendaraan}
        onChangeText={(v) => handleChange("kendaraan", v)}
      />

      <Text style={styles.label}>Tanggal :</Text>
      <TouchableOpacity style={styles.datePicker} onPress={showDatePicker}>
        <Text style={styles.dateText}>
          {form.tanggal.toLocaleDateString("id-ID")}
        </Text>
        <MaterialIcons name="calendar-today" size={20} color="white" />
      </TouchableOpacity>

      <Text style={styles.label}>Qty :</Text>
      <TextInput
        style={styles.input}
        value={form.qty}
        onChangeText={(v) => handleChange("qty", v)}
        keyboardType="numeric"
        placeholder="50"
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
    flexGrow: 1,
  },
  picker: {
    backgroundColor: "#888",
    color: "white",
    borderRadius: 5,
    marginBottom: 10,
  },
  label: {
    fontWeight: "bold",
    marginTop: 10,
    marginBottom: 4,
  },
  input: {
    backgroundColor: "#777",
    color: "#fff",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 6,
  },
  datePicker: {
    backgroundColor: "#777",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 6,
  },
  dateText: {
    color: "#fff",
  },
  button: {
    backgroundColor: "#6DA4F7",
    paddingVertical: 14,
    borderRadius: 20,
    alignItems: "center",
    marginTop: 30,
  },
  buttonText: {
    fontWeight: "bold",
    fontSize: 16,
    color: "#000",
  },
});
