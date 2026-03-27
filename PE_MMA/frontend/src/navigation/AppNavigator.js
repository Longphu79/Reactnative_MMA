import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoginScreen from "../screens/LoginScreen";
import RegisterScreen from "../screens/RegisterScreen";
import ProductListScreen from "../screens/ProductListScreen";
import AddProductScreen from "../screens/AddProductScreen";
import EditProductScreen from "../screens/EditProductScreen";
import CartScreen from "../screens/CartScreen";
import RevenueScreen from "../screens/RevenueScreen";
import ProductDetailScreen from "../screens/ProductDetailScreen";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {

  return (

    <Stack.Navigator>

      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
      <Stack.Screen name="Products" component={ProductListScreen} />
      <Stack.Screen name="AddProduct" component={AddProductScreen}/>
      <Stack.Screen name="EditProduct" component={EditProductScreen}/>
      <Stack.Screen name="Cart" component={CartScreen}/>
      <Stack.Screen name="Revenue" component={RevenueScreen}/>
      <Stack.Screen
          name="ProductDetail"
          component={ProductDetailScreen}
          options={{ title: "Product Detail" }}
      />


    </Stack.Navigator>

  );

}