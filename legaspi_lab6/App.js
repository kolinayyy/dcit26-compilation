import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

const products = [
  {
    id: "1",
    title: "GTA VI",
    description: "Grand Theft Auto VI is a 2026 action-adventure game developed and published by Rockstar Games.",
    rating: 5,
  },
  {
    id: "2",
    title: "Minecraft",
    description: "Minecraft is a sandbox video game developed and published by the Swedish company Mojang Studios.",
    rating: 4.9,
  },
  {
    id: "3",
    title: "Fortnite",
    description: "Fortnite is a 2017 online video game and game platform developed and released by Epic Games.",
    rating: 3.5,
  },
];

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  if (selectedProduct) {
    return (
      <View style={styles.container}>
        <View style={styles.productHeader}>
          <TouchableOpacity onPress={() => setSelectedProduct(null)}>
            <Text style={styles.backArrow}>←</Text>
          </TouchableOpacity>

          <Text style={styles.pageTitle}>Product</Text>
        </View>

        <Text style={styles.detailTitle}>{selectedProduct.title}</Text>
        <Text style={styles.detailText}>
          Description: {selectedProduct.description}
        </Text>
        <Text style={styles.detailText}>Rating: {selectedProduct.rating}</Text>
        <Text style={styles.detailText}>Key: {selectedProduct.id}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.pageTitle}>Home</Text>

      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.productItem}
            onPress={() => setSelectedProduct(item)}
          >
            <Text>{item.title}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    paddingTop: 60,
    backgroundColor: "#fff",
  },
  pageTitle: {
    fontSize: 24,
    fontWeight: "bold",
  },
  productHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  backArrow: {
    fontSize: 24,
    marginRight: 12,
  },
  productItem: {
    padding: 16,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "black",
    borderRadius: 0,
    backgroundColor: "transparent",
  },
  detailTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 12,
  },
  detailText: {
    fontSize: 16,
    marginBottom: 10,
  },
});