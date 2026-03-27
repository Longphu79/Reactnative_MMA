import React, { useEffect, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Login({ setIsLoggedIn }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  // 🔹 Khi mở app → load username đã nhớ
  useEffect(() => {
    const loadRememberedUser = async () => {
      const savedUsername = await AsyncStorage.getItem("rememberedUsername");
      if (savedUsername) {
        setUsername(savedUsername);
        setRememberMe(true);
      }
      const savedPassword = await AsyncStorage.getItem("rememberedPassword");
      if (savedPassword) setPassword(savedPassword);

    };
    loadRememberedUser();
  }, []);

  const handleLogin = async () => {
    // Demo login đơn giản
    if (username === "admin" && password === "123456") {
      if (rememberMe) {
        await AsyncStorage.setItem("rememberedUsername", username);
        await AsyncStorage.setItem("rememberedPassword", password);
      } else {
        await AsyncStorage.removeItem("rememberedUsername");
        await AsyncStorage.removeItem("rememberedPassword");
      }
      setIsLoggedIn(true);
    } else {
      alert("Sai tài khoản hoặc mật khẩu");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

      <TextInput
        placeholder="Username"
        style={styles.input}
        value={username}
        onChangeText={setUsername}
      />

      <TextInput
        placeholder="Password"
        style={styles.input}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity
        style={styles.remember}
        onPress={() => setRememberMe(!rememberMe)}
      >
        <Text>{rememberMe ? "☑" : "☐"} Remember Me</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={{ color: "#fff" }}>Login</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20 },
  title: { fontSize: 24, marginBottom: 20, textAlign: "center" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
  remember: { marginBottom: 15 },
  button: {
    backgroundColor: "#2196F3",
    padding: 12,
    alignItems: "center",
    borderRadius: 5,
  },
});
