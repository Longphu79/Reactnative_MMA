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

export default function EditProductScreen({ route, navigation }) {

  const { product } = route.params;

  const [name, setName] = useState(product.name);
  const [description, setDescription] = useState(product.description);
  const [price, setPrice] = useState(String(product.price));
  const [image, setImage] = useState(product.image);

  const handleUpdate = async () => {

    try {

      await API.put(`/products/${product._id}`, {
        name,
        description,
        price,
        image
      });

      Alert.alert("Success", "Product updated");

      navigation.goBack();

    } catch (error) {

      Alert.alert("Error", "Update failed");

    }
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Edit Product</Text>

      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        value={description}
        onChangeText={setDescription}
      />

      <TextInput
        style={styles.input}
        value={price}
        keyboardType="numeric"
        onChangeText={setPrice}
      />

      <TextInput
        style={styles.input}
        value={image}
        onChangeText={setImage}
      />

      <TouchableOpacity style={styles.button} onPress={handleUpdate}>
        <Text style={styles.btnText}>Update</Text>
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
    backgroundColor:"#3498db",
    padding:12,
    borderRadius:6,
    alignItems:"center"
  },

  btnText:{
    color:"white"
  }

});