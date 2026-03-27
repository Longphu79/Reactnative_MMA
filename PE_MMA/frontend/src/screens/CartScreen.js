import React, { useContext } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Image
} from "react-native";

import { CartContext } from "../context/CartContext";
import API from "../api/api";

export default function CartScreen() {

  const { cart, removeFromCart, clearCart } = useContext(CartContext);

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const checkout = async () => {

    try {

      await API.post("/orders", {
        items: cart,
        total
      });

      Alert.alert("Success", "Order placed");

      clearCart();

    } catch (error) {

      Alert.alert("Error", "Checkout failed");

    }

  };

  const renderItem = ({ item }) => (

    <View style={styles.card}>

      <Image
        source={{
          uri: item.image || "https://via.placeholder.com/100"
        }}
        style={styles.image}
      />

      <View style={styles.info}>

        <Text style={styles.name}>
          {item.name}
        </Text>

        <Text style={styles.price}>
          ${item.price}
        </Text>

        <Text style={styles.qty}>
          Quantity: {item.quantity}
        </Text>

        <TouchableOpacity
          style={styles.removeBtn}
          onPress={() => removeFromCart(item._id)}
        >
          <Text style={styles.removeText}>
            Remove
          </Text>
        </TouchableOpacity>

      </View>

    </View>

  );

  return (

    <View style={styles.container}>

      <Text style={styles.title}>
        🛒 My Cart
      </Text>

      <FlatList
        data={cart}
        keyExtractor={(item) => item._id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
      />

      <View style={styles.footer}>

        <Text style={styles.total}>
          Total: ${total.toFixed(2)}
        </Text>

        <TouchableOpacity
          style={styles.checkoutBtn}
          onPress={checkout}
        >
          <Text style={styles.checkoutText}>
            Checkout
          </Text>
        </TouchableOpacity>

      </View>

    </View>

  );
}

const styles = StyleSheet.create({

  container:{
    flex:1,
    padding:16,
    backgroundColor:"#f5f6fa"
  },

  title:{
    fontSize:28,
    fontWeight:"bold",
    marginBottom:10
  },

  card:{
    flexDirection:"row",
    backgroundColor:"white",
    borderRadius:10,
    marginBottom:12,
    elevation:3
  },

  image:{
    width:90,
    height:90,
    borderTopLeftRadius:10,
    borderBottomLeftRadius:10
  },

  info:{
    flex:1,
    padding:10
  },

  name:{
    fontSize:18,
    fontWeight:"bold"
  },

  price:{
    color:"#27ae60",
    marginTop:4,
    fontWeight:"bold"
  },

  qty:{
    marginTop:4,
    color:"#555"
  },

  removeBtn:{
    marginTop:8,
    backgroundColor:"#e74c3c",
    padding:6,
    borderRadius:6,
    alignSelf:"flex-start"
  },

  removeText:{
    color:"white",
    fontWeight:"bold"
  },

  footer:{
    borderTopWidth:1,
    borderColor:"#ddd",
    paddingTop:10
  },

  total:{
    fontSize:20,
    fontWeight:"bold",
    marginBottom:10
  },

  checkoutBtn:{
    backgroundColor:"#27ae60",
    padding:14,
    borderRadius:8,
    alignItems:"center"
  },

  checkoutText:{
    color:"white",
    fontWeight:"bold",
    fontSize:16
  }

});