import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, ActivityIndicator } from "react-native";
import API from "../api/api";

export default function RevenueScreen() {

  const [revenue, setRevenue] = useState(0);
  const [orders, setOrders] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {

    try {

      const res = await API.get("/orders");

      setOrders(res.data.length);

      const total = res.data.reduce(
        (sum, order) => sum + order.total,
        0
      );

      setRevenue(total);

    } catch (error) {

      console.log(error);

    } finally {
      setLoading(false);
    }

  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#27ae60" />
        <Text>Loading...</Text>
      </View>
    );
  }

  return (

    <View style={styles.container}>

      <Text style={styles.title}>
        📊 Revenue Dashboard
      </Text>

      {/* CARD ORDERS */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Total Orders</Text>
        <Text style={styles.cardValue}>{orders}</Text>
      </View>

      {/* CARD REVENUE */}
      <View style={[styles.card, styles.revenueCard]}>
        <Text style={styles.cardTitle}>Total Revenue</Text>
        <Text style={styles.revenueValue}>
          ${revenue.toLocaleString()}
        </Text>
      </View>

    </View>

  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f6fa"
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20
  },

  card: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 12,
    marginBottom: 15,
    elevation: 3
  },

  revenueCard: {
    backgroundColor: "#27ae60"
  },

  cardTitle: {
    fontSize: 16,
    color: "#777",
    marginBottom: 8
  },

  cardValue: {
    fontSize: 28,
    fontWeight: "bold"
  },

  revenueValue: {
    fontSize: 32,
    fontWeight: "bold",
    color: "white"
  }

});