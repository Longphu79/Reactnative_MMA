import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";
import API from "../api/api";

export default function RegisterScreen({ navigation }) {

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleRegister = async () => {
     console.log("REGISTER BUTTON PRESSED");
    if (!email.includes("@")) {
      Alert.alert("Invalid email");
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Passwords do not match");
      return;
    }

    try {

      await API.post("/register", {
        fullName,
        email,
        password
      });
       console.log("REGISTER SUCCESS:", res.data);
      Alert.alert("Success", "Account created");

      navigation.navigate("Login");

    } catch (error) {

  console.log("REGISTER ERROR:", error.response?.data || error.message);

  Alert.alert(
    "Register failed",
    error.response?.data?.message || "Server error"
  );

  }
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Register</Text>

      <TextInput
        style={styles.input}
        placeholder="Full Name"
        value={fullName}
        onChangeText={setFullName}
      />

      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TextInput
        style={styles.input}
        placeholder="Confirm Password"
        secureTextEntry
        value={confirmPassword}
        onChangeText={setConfirmPassword}
      />

      <TouchableOpacity style={styles.button} onPress={handleRegister}>
        <Text style={styles.btnText}>Register</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate("Login")}>
        <Text>Back to login</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20
  },

  title: {
    fontSize: 28,
    textAlign: "center",
    marginBottom: 20
  },

  input: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 10,
    borderRadius: 6
  },

  button: {
    backgroundColor: "#3498db",
    padding: 12,
    borderRadius: 6,
    marginBottom: 10
  },

  btnText: {
    color: "white",
    textAlign: "center"
  }

});