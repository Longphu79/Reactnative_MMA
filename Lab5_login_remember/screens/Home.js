import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function Home({ setIsLoggedIn }) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Welcome 🎉</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => setIsLoggedIn(false)}
      >
        <Text style={{ color: "#fff" }}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  text: { fontSize: 22, marginBottom: 20 },
  button: {
    backgroundColor: "#F44336",
    padding: 12,
    borderRadius: 5,
  },
});
