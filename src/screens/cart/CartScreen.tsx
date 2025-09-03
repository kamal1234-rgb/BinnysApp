import React from "react";
import { View, Text, FlatList, StyleSheet, Button, TouchableOpacity } from "react-native";
import { useCartStore } from "../../store/cartStore";

const CartScreen: React.FC = () => {
  const { cart, removeFromCart, clearCart } = useCartStore();

  function checkoutItems(){
    // clearCart()
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🛒 Cart</Text>

      {cart.length === 0 ? (
        <Text style={styles.empty}>Your cart is empty</Text>
      ) : (
        <>
          <FlatList
            data={cart}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <View style={styles.item}>
                <Text>{item.title}</Text>
                <TouchableOpacity
                        style={styles.button}
                        onPress={() => removeFromCart(item.id)}
                      >
                        <Text style={styles.buttonText}>-</Text>
                      </TouchableOpacity>
              </View>
            )}
          />
          <Text style={styles.total}>Total Items: {cart.length}</Text>
          <Button title="Checkout Items" onPress={checkoutItems} />
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 10 },
  empty: { fontSize: 16, color: "gray" },
  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderColor: "#ddd",
  },
  total: {
    marginTop: 10,
    fontSize: 18,
    textAlign:'right',
    fontWeight: "600",
    marginBottom:10
  },
    button: {
    backgroundColor: "#8d9cabff",
    paddingHorizontal: 10,
    borderRadius: 15,
  },
  buttonText: {
    fontSize: 26,
    color: "#fff",
    fontWeight: "700",
  },
});

export default CartScreen;
