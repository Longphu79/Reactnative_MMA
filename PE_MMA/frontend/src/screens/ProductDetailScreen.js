import React, { useContext } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView
} from "react-native";

import { CartContext } from "../context/CartContext";

export default function ProductDetailScreen({ route }) {

  const { product } = route.params;
  const { addToCart } = useContext(CartContext);

  return (

    <ScrollView style={styles.container}>

      {/* IMAGE */}

      <View style={styles.imageContainer}>

        <Image
          source={{
            uri: product.image || "https://via.placeholder.com/400"
          }}
          style={styles.image}
          resizeMode="contain"
        />

      </View>

      {/* PRODUCT INFO */}

      <View style={styles.content}>

        <Text style={styles.name}>
          {product.name}
        </Text>

        <Text style={styles.price}>
          ${product.price}
        </Text>

        <View style={styles.divider} />

        <Text style={styles.descTitle}>
          Description
        </Text>

        <Text style={styles.desc}>
          {product.description}
        </Text>

      </View>

      {/* ADD TO CART */}

      <View style={styles.bottom}>

        <TouchableOpacity
          style={styles.cartBtn}
          onPress={() => addToCart(product)}
        >
          <Text style={styles.cartText}>
            Add to Cart
          </Text>
        </TouchableOpacity>

      </View>

    </ScrollView>

  );

}

const styles = StyleSheet.create({

  container:{
    flex:1,
    backgroundColor:"#f5f6fa"
  },

  imageContainer:{
    backgroundColor:"white",
    alignItems:"center",
    justifyContent:"center",
    padding:20
  },

  image:{
    width:"100%",
    height:250
  },

  content:{
    backgroundColor:"white",
    padding:20,
    marginTop:10
  },

  name:{
    fontSize:26,
    fontWeight:"bold",
    marginBottom:10
  },

  price:{
    fontSize:22,
    color:"#27ae60",
    fontWeight:"bold"
  },

  divider:{
    height:1,
    backgroundColor:"#eee",
    marginVertical:15
  },

  descTitle:{
    fontSize:18,
    fontWeight:"bold",
    marginBottom:8
  },

  desc:{
    color:"#555",
    lineHeight:22
  },

  bottom:{
    padding:20
  },

  cartBtn:{
    backgroundColor:"#27ae60",
    padding:16,
    borderRadius:10,
    alignItems:"center",
    elevation:2
  },

  cartText:{
    color:"white",
    fontSize:16,
    fontWeight:"bold"
  }

});