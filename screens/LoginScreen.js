import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { MaterialIcons, Entypo } from "@expo/vector-icons";

export default function LoginScreen({ navigation }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const handleLogin = async () => {
    if (!username || !password) {
      Alert.alert("Error", "Username dan Password wajib diisi");
      return;
    }

    try {
      const response = await fetch("http://192.168.0.116:3000/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (response.ok) {
        Alert.alert("Sukses", data.message);
        navigation.replace("Home");
      } else {
        Alert.alert("Gagal", data.message || "Login gagal");
      }
    } catch (error) {
      console.error(error);
      Alert.alert("Error", "Terjadi kesalahan server");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>APLIKASI{"\n"}STOK - DRUM</Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Username / E-mail..."
          placeholderTextColor="#999"
          value={username}
          onChangeText={setUsername}
        />
        <MaterialIcons name="email" size={24} color="#555" />
      </View>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Password......"
          placeholderTextColor="#999"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />
        <Entypo name="lock" size={24} color="#555" />
      </View>

      <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
        <Text style={styles.loginButtonText}>Login</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#6DA4F7",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 30,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    fontFamily: "serif",
    textAlign: "center",
    marginBottom: 40,
    color: "#000",
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f1f1f1",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 15,
    width: "100%",
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: "#000",
    paddingRight: 10,
  },
  rememberMeRow: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    marginBottom: 15,
  },
  rememberMeText: {
    color: "#000",
    marginLeft: 5,
  },
  loginButton: {
    backgroundColor: "#2B2D8F",
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 8,
    marginBottom: 20,
    width: "100%",
  },
  loginButtonText: {
    color: "#fff",
    fontWeight: "bold",
    textAlign: "center",
    fontSize: 16,
  },
  link: {
    color: "#000",
    textDecorationLine: "underline",
    fontStyle: "italic",
    marginVertical: 5,
  },
});
