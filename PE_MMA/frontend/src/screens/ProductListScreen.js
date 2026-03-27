import React, { useEffect, useState, useContext, useCallback} from "react";
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Image
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { CartContext } from "../context/CartContext";
import API from "../api/api";

export default function ProductListScreen({ navigation }) {

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [sortAsc, setSortAsc] = useState(true);

  const { addToCart } = useContext(CartContext);

  useFocusEffect(
    useCallback(() => {
    fetchProducts();
   }, [])
 );

  const fetchProducts = async () => {

    try {

      const res = await API.get("/products");

      setProducts(res.data);

    } catch (error) {

      console.log(error);
      Alert.alert("Error", "Cannot load products");

    }
  };

  const handleDelete = (id) => {

    Alert.alert(
      "Confirm",
      "Delete this product?",
      [
        { text: "Cancel" },
        {
          text: "Delete",
          onPress: async () => {

            await API.delete(`/products/${id}`);
            fetchProducts();

          }
        }
      ]
    );
  };

  const filteredProducts = products
    .filter(p =>
      p.name.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) =>
      sortAsc ? a.price - b.price : b.price - a.price
    );

  const renderItem = ({ item }) => (

  <TouchableOpacity
    style={styles.card}
    activeOpacity={0.85}
    onPress={() =>
      navigation.navigate("ProductDetail", { product: item })
    }
  >

    <Image
      source={{
        uri: item.image || "https://via.placeholder.com/150"
      }}
      style={styles.image}
    />

    <View style={styles.info}>

      <Text style={styles.name}>{item.name}</Text>

      <Text style={styles.desc}>
        {item.description}
      </Text>

      <Text style={styles.price}>
        ${item.price}
      </Text>

      <View style={styles.actions}>

        <TouchableOpacity
          style={styles.editBtn}
          onPress={() =>
            navigation.navigate("EditProduct", { product: item })
          }
        >
          <Text style={styles.btnText}>Edit</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.deleteBtn}
          onPress={() => handleDelete(item._id)}
        >
          <Text style={styles.btnText}>Delete</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.cartBtn}
          onPress={() => addToCart(item)}
        >
          <Text style={styles.btnText}>Add</Text>
        </TouchableOpacity>

      </View>

    </View>

  </TouchableOpacity>

);

  return (

    <View style={styles.container}>

      <Text style={styles.title}>Products</Text>

      <TouchableOpacity
       style={styles.cartButton}
       onPress={() => navigation.navigate("Cart")}
      >
       <Text style={styles.cartText}>🛒 Cart</Text>
      </TouchableOpacity>

      <TouchableOpacity
      style={styles.revenueBtn}
      onPress={() => navigation.navigate("Revenue")}
    >
      <Text style={styles.headerText}>📊 Revenue</Text>
    </TouchableOpacity>

      <TextInput
        placeholder="Search product..."
        style={styles.search}
        value={search}
        onChangeText={setSearch}
      />

      <TouchableOpacity
        style={styles.sortBtn}
        onPress={() => setSortAsc(!sortAsc)}
      >
        <Text style={{ color: "white" }}>
          Sort Price {sortAsc ? "↑" : "↓"}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.addBtn}
        onPress={() => navigation.navigate("AddProduct")}
      >
        <Text style={{ color: "white", fontWeight: "bold" }}>
          + Add Product
        </Text>
      </TouchableOpacity>

      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item._id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
      />

    </View>

  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#f5f6fa"
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 10
  },

  search: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
    backgroundColor: "white"
  },

  sortBtn: {
    backgroundColor: "#f39c12",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 10
  },

  addBtn: {
    backgroundColor: "#27ae60",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 15
  },

  card: {
    flexDirection: "row",
    backgroundColor: "white",
    borderRadius: 10,
    marginBottom: 12,
    elevation: 3
  },

  image: {
    width: 100,
    height: 100,
    borderTopLeftRadius: 10,
    borderBottomLeftRadius: 10
  },

  info: {
    flex: 1,
    padding: 10
  },

  name: {
    fontSize: 18,
    fontWeight: "bold"
  },

  desc: {
    color: "#666",
    marginVertical: 4
  },

  price: {
    color: "#27ae60",
    fontWeight: "bold",
    marginBottom: 6
  },

  actions: {
    flexDirection: "row"
  },

  editBtn: {
    backgroundColor: "#3498db",
    padding: 6,
    borderRadius: 6,
    marginRight: 8
  },

  deleteBtn: {
    backgroundColor: "#e74c3c",
    padding: 6,
    borderRadius: 6,
    marginRight: 8
  },

  cartBtn: {
    backgroundColor: "#2ecc71",
    padding: 6,
    borderRadius: 6
  },

  btnText: {
    color: "white",
    fontWeight: "bold"
  }

});