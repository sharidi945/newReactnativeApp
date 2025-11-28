import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
  Alert,
} from "react-native";

const products = [
  {
    id: "1",
    name: "Chocolate Truffle Cake",
    price: 1099,
    image:
      "https://images.pexels.com/photos/533326/pexels-photo-533326.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "2",
    name: "Vanilla Cream Cake",
    price: 899,
    image:
      "https://images.pexels.com/photos/4109998/pexels-photo-4109998.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "3",
    name: "Red Velvet Cake",
    price: 999,
    image:
      "https://images.pexels.com/photos/3779937/pexels-photo-3779937.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "4",
    name: "Strawberry Cake",
    price: 950,
    image:
      "https://images.pexels.com/photos/3026808/pexels-photo-3026808.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "5",
    name: "Coffee Mocha Cake",
    price: 1050,
    image:
      "https://images.pexels.com/photos/1762908/pexels-photo-1762908.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "6",
    name: "Blueberry Cheesecake",
    price: 1150,
    image:
      "https://images.pexels.com/photos/1633521/pexels-photo-1633521.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "7",
    name: "Cappuccino Coffee",
    price: 350,
    image:
      "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "8",
    name: "Latte Coffee",
    price: 299,
    image:
      "https://images.pexels.com/photos/2396220/pexels-photo-2396220.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "9",
    name: "Espresso Shot",
    price: 250,
    image:
      "https://images.pexels.com/photos/209291/pexels-photo-209291.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "10",
    name: "Pastry Slice",
    price: 180,
    image:
      "https://images.pexels.com/photos/533353/pexels-photo-533353.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "11",
    name: "Cupcake",
    price: 120,
    image:
      "https://images.pexels.com/photos/227432/pexels-photo-227432.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "12",
    name: "Cold Coffee",
    price: 380,
    image:
      "https://images.pexels.com/photos/434213/pexels-photo-434213.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
];

const cartImage =
  "https://th.bing.com/th/id/OIP.OGU9ugD58HP7lO-zY0gyTAAAAA?w=199&h=199&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3";

export default function Practice() {
  const [cartItems, setCartItems] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const addToCart = (product) => {
    setCartItems((prev) => {
      const index = prev.findIndex((item) => item.id === product.id);
      if (index >= 0) {
        const updated = [...prev];
        updated[index].quantity += 1;
        return updated;
      } else {
        return [...prev, { ...product, quantity: 1 }];
      }
    });
  };

  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const increaseQty = (id) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0
  );

  const handleBuyNow = () => {
    Alert.alert("Purchase Successful 🎉", `You bought items worth $${totalPrice}!`);
    setCartItems([]);
    setShowCart(false);
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#f2f2f2" }}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>CAKE & COFFEE SHOP</Text>
        <TouchableOpacity
          style={styles.cartIcon}
          onPress={() => setShowCart(!showCart)}
        >
          <Image source={{ uri: cartImage }} style={{ width: 30, height: 30 }} />
          {totalItems > 0 && (
            <View style={styles.cartBadge}>
              <Text style={styles.badgeText}>{totalItems}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

   
      {showCart && (
        <View style={styles.cartDropdown}>
          <TouchableOpacity
            onPress={() => setShowCart(false)}
            style={styles.closeBtn}
          >
            <Text style={styles.closeBtnText}>✕</Text>
          </TouchableOpacity>

          {cartItems.length === 0 ? (
            <Text style={{ textAlign: "center", padding: 10 }}>Cart is empty</Text>
          ) : (
            <>
              <ScrollView style={{ maxHeight: 200 }}>
                {cartItems.map((item) => (
                  <View key={item.id} style={styles.cartItem}>
                    <Image source={{ uri: item.image }} style={styles.cartItemImage} />
                    <View style={{ flex: 1, marginLeft: 10 }}>
                      <Text style={styles.cartItemName}>{item.name}</Text>
                      <Text style={styles.cartItemPrice}>
                        ${item.price * item.quantity}
                      </Text>
                    </View>
                    <View style={styles.qtyContainer}>
                      <TouchableOpacity
                        onPress={() => decreaseQty(item.id)}
                        style={styles.qtyBtn}
                      >
                        <Text style={styles.qtyText}>-</Text>
                      </TouchableOpacity>
                      <Text style={styles.qtyNumber}>{item.quantity}</Text>
                      <TouchableOpacity
                        onPress={() => increaseQty(item.id)}
                        style={styles.qtyBtn}
                      >
                        <Text style={styles.qtyText}>+</Text>
                      </TouchableOpacity>
                    </View>
                    <TouchableOpacity onPress={() => removeFromCart(item.id)}>
                      <Text style={styles.removeBtn}>Remove</Text>
                    </TouchableOpacity>
                  </View>
                ))}
              </ScrollView>
              <Text style={styles.total}>Total: ${totalPrice}</Text>
              <TouchableOpacity style={styles.buyNowBtn} onPress={handleBuyNow}>
                <Text style={styles.buyNowText}>Buy Now</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      )}

    
      <FlatList
        numColumns={2}
        contentContainerStyle={{ padding: 10 }}
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.productContainer}>
            <Image source={{ uri: item.image }} style={styles.productImage} />
            <Text style={styles.productName}>{item.name}</Text>
            <Text style={styles.productPrice}>${item.price}</Text>
            <TouchableOpacity
              style={styles.addBtn}
              onPress={() => addToCart(item)}
            >
              <Text style={styles.addBtnText}>Add to Cart</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#7d358fff",
    padding: 15,
  },
  headerText: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
  },
  cartIcon: { position: "relative" },
  cartBadge: {
    position: "absolute",
    right: -8,
    top: -5,
    backgroundColor: "red",
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  badgeText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 12,
  },
  cartDropdown: {
    position: "absolute",
    top: 70,
    right: 10,
    width: 320,
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
    zIndex: 10,
  },
  closeBtn: {
    position: "absolute",
    top: 5,
    right: 5,
    padding: 5,
    zIndex: 11,
  },
  closeBtnText: {
    fontSize: 18,
    color: "red",
    fontWeight: "bold",
  },
  cartItem: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 5,
    borderBottomWidth: 0.5,
    borderBottomColor: "#ddd",
    paddingBottom: 5,
  },
  cartItemImage: { width: 50, height: 50, borderRadius: 5 },
  cartItemName: { fontSize: 14, fontWeight: "500" },
  cartItemPrice: { fontSize: 13, color: "#555" },
  qtyContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 5,
  },
  qtyBtn: {
    backgroundColor: "#eee",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  qtyText: { fontSize: 16, fontWeight: "bold" },
  qtyNumber: { marginHorizontal: 6, fontSize: 14 },
  removeBtn: { color: "red", fontSize: 12, marginLeft: 5 },
  total: {
    fontWeight: "bold",
    textAlign: "right",
    marginTop: 5,
    fontSize: 16,
  },
  buyNowBtn: {
    backgroundColor: "#00b33c",
    paddingVertical: 10,
    borderRadius: 6,
    marginTop: 10,
  },
  buyNowText: {
    color: "#fff",
    fontWeight: "bold",
    textAlign: "center",
    fontSize: 16,
  },
  productContainer: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 10,
    margin: 5,
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    alignItems: "center",
  },
  productImage: { width: 120, height: 120, marginBottom: 10, borderRadius: 8 },
  productName: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 3,
    textAlign: "center",
  },
  productPrice: { fontSize: 13, color: "#555", marginBottom: 8 },
  addBtn: {
    backgroundColor: "#b300ffff",
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 5,
  },
  addBtnText: { color: "#fff", fontWeight: "bold", fontSize: 13 },
});
