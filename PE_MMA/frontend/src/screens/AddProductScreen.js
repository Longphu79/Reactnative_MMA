import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert
} from "react-native";

import API from "../api/api";

export default function AddProductScreen({ navigation }) {

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");

  const handleAddProduct = async () => {

    if (!name || !price) {
      Alert.alert("Error", "Name and price are required");
      return;
    }

    try {

      await API.post("/products", {
        name,
        description,
        price,
        image
      });

      Alert.alert("Success", "Product added");

      navigation.goBack();

    } catch (error) {

      Alert.alert("Error", "Cannot add product");

    }
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Add Product</Text>

      <TextInput
        placeholder="Product Name"
        style={styles.input}
        value={name}
        onChangeText={setName}
      />

      <TextInput
        placeholder="Description"
        style={styles.input}
        value={description}
        onChangeText={setDescription}
      />

      <TextInput
        placeholder="Price"
        style={styles.input}
        keyboardType="numeric"
        value={price}
        onChangeText={setPrice}
      />

      <TextInput
        placeholder="Image URL"
        style={styles.input}
        value={image}
        onChangeText={setImage}
      />

      <TouchableOpacity style={styles.button} onPress={handleAddProduct}>
        <Text style={styles.btnText}>Add Product</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  container:{
    flex:1,
    padding:20
  },

  title:{
    fontSize:24,
    marginBottom:20
  },

  input:{
    borderWidth:1,
    padding:10,
    marginBottom:10,
    borderRadius:6
  },

  button:{
    backgroundColor:"#27ae60",
    padding:12,
    borderRadius:6,
    alignItems:"center"
  },

  btnText:{
    color:"white"
  }

});