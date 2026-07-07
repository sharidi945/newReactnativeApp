import React, { useRef, useEffect, useState } from 'react';
import {
  Animated,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
} from 'react-native';

const COFFEE_DATA = [
  { id: 1, title: 'Espresso', desc: 'Strong and bold coffee shot.' },
  { id: 2, title: 'Cappuccino', desc: 'Espresso with steamed milk foam.' },
  { id: 3, title: 'Latte', desc: 'Smooth espresso with milk.' },
  { id: 4, title: 'Cold Brew', desc: 'Slow steeped & refreshing.' },
];

const PRICES = { S: 3, M: 4, L: 5 };
const BARISTA_SPECIAL = 'Vanilla Latte ☕';

function CoffeeCard({ item, onAdd, onLike }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(30)).current;

  const [size, setSize] = useState('M');
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const toggleLike = () => {
    setLiked(!liked);
    onLike();
  };

  return (
    <Animated.View
      style={[
        styles.card,
        { opacity: fadeAnim, transform: [{ translateY }] },
      ]}
    >
      <View style={styles.cardHeader}>
        <Text style={styles.cardTitle}>{item.title}</Text>
        <TouchableOpacity onPress={toggleLike}>
          <Text style={{ fontSize: 20 }}>{liked ? '❤️' : '🤍'}</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.cardDesc}>{item.desc}</Text>

      <View style={styles.sizeRow}>
        {['S', 'M', 'L'].map(s => (
          <TouchableOpacity
            key={s}
            onPress={() => setSize(s)}
            style={[
              styles.sizeBtn,
              size === s && styles.sizeBtnActive,
            ]}
          >
            <Text style={{ color: '#fff' }}>{s}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.cardFooter}>
        <Text style={styles.price}>${PRICES[size].toFixed(2)}</Text>
        <TouchableOpacity
          style={styles.addBtn}
          onPress={() =>
            onAdd({
              ...item,
              size,
              price: PRICES[size],
              qty: 1,
            })
          }
        >
          <Text style={{ color: '#fff' }}>Add</Text>
        </TouchableOpacity>
      </View>
    </Animated.View>
  );
}

export default function CoffeePage() {
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [profileTab, setProfileTab] = useState(false);
  const [points, setPoints] = useState(0);
  const [likes, setLikes] = useState(0);

  const filtered = COFFEE_DATA.filter(c =>
    c.title.toLowerCase().includes(search.toLowerCase())
  );

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const updateQty = (index, delta) => {
    const updated = [...cart];
    updated[index].qty += delta;
    if (updated[index].qty <= 0) {
      updated.splice(index, 1);
    }
    setCart(updated);
  };

  const placeOrder = () => {
    setPoints(points + cart.length * 10);
    setCart([]);
    setShowCart(false);
    alert('☕ Order placed! Brewed with love.');
  };

  if (profileTab) {
    return (
      <View style={styles.container}>
        <Text style={styles.header}>Your Profile 👤</Text>

        <View style={styles.profileCard}>
          <Text style={styles.profileText}>Name: Coffee Lover</Text>
          <Text style={styles.profileText}>Loyalty Points: ⭐ {points}</Text>
          <Text style={styles.profileText}>Favorites: ❤️ {likes}</Text>
        </View>

        <TouchableOpacity
          style={styles.closeBtn}
          onPress={() => setProfileTab(false)}
        >
          <Text style={{ color: '#fff' }}>Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Coffee Bliss ☕</Text>

      {/* SHOP INFO */}
      <View style={styles.shopInfo}>
        <Text style={styles.shopText}>📍 Downtown Brew Street</Text>
        <Text style={styles.shopText}>⏰ Open: 8 AM – 10 PM</Text>
        <Text style={styles.shopText}>⭐ 4.8 Rating</Text>
        <Text style={styles.special}>Today’s Special: {BARISTA_SPECIAL}</Text>
      </View>

      <TextInput
        placeholder="Search coffee..."
        placeholderTextColor="#d9b382"
        value={search}
        onChangeText={setSearch}
        style={styles.search}
      />

      <ScrollView>
        {filtered.map(item => (
          <CoffeeCard
            key={item.id}
            item={item}
            onAdd={coffee => setCart([...cart, coffee])}
            onLike={() => setLikes(likes + 1)}
          />
        ))}
      </ScrollView>

      {/* CART MODAL */}
      <Modal visible={showCart} animationType="slide">
        <View style={styles.cartContainer}>
          <Text style={styles.cartHeader}>Your Order 🛒</Text>

          {cart.map((item, index) => (
            <View key={index} style={styles.cartItem}>
              <Text style={styles.cartText}>
                {item.title} ({item.size})
              </Text>
              <View style={styles.qtyRow}>
                <TouchableOpacity onPress={() => updateQty(index, -1)}>
                  <Text style={styles.qtyBtn}>−</Text>
                </TouchableOpacity>
                <Text style={styles.qty}>{item.qty}</Text>
                <TouchableOpacity onPress={() => updateQty(index, 1)}>
                  <Text style={styles.qtyBtn}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}

          <Text style={styles.total}>Total: ${total.toFixed(2)}</Text>

          <TouchableOpacity style={styles.closeBtn} onPress={placeOrder}>
            <Text style={{ color: '#fff' }}>Place Order</Text>
          </TouchableOpacity>
        </View>
      </Modal>

      {/* NAV */}
      <View style={styles.nav}>
        <View style={styles.navItem}>
          <Text style={styles.navIcon}>☕</Text>
          <Text style={styles.navText}>Coffee</Text>
        </View>

        <TouchableOpacity style={styles.navItem} onPress={() => setShowCart(true)}>
          <Text style={styles.navIcon}>🛒</Text>
          {cart.length > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{cart.length}</Text>
            </View>
          )}
          <Text style={styles.navText}>Cart</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => setProfileTab(true)}
        >
          <Text style={styles.navIcon}>👤</Text>
          <Text style={styles.navText}>Profile</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#4B2E00', paddingTop: 40 },
  header: { fontSize: 28, color: '#ffebcd', textAlign: 'center', fontWeight: '700' },
  shopInfo: { margin: 15, backgroundColor: '#6F4E37', padding: 12, borderRadius: 12 },
  shopText: { color: '#ffebcd' },
  special: { color: '#ffd700', marginTop: 6, fontWeight: '700' },
  search: { backgroundColor: '#6F4E37', margin: 15, borderRadius: 12, padding: 12, color: '#fff' },
  card: { backgroundColor: '#6F4E37', margin: 15, padding: 15, borderRadius: 16 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between' },
  cardTitle: { color: '#ffebcd', fontSize: 22, fontWeight: '700' },
  cardDesc: { color: '#d9b382', marginTop: 6 },
  sizeRow: { flexDirection: 'row', marginTop: 10 },
  sizeBtn: { borderWidth: 1, borderColor: '#fff', borderRadius: 20, padding: 6, marginRight: 10 },
  sizeBtnActive: { backgroundColor: '#d2691e' },
  cardFooter: { marginTop: 12, flexDirection: 'row', justifyContent: 'space-between' },
  price: { color: '#fff', fontSize: 18, fontWeight: '700' },
  addBtn: { backgroundColor: '#d2691e', paddingHorizontal: 18, borderRadius: 20 },
  nav: { flexDirection: 'row', justifyContent: 'space-around', padding: 12, backgroundColor: '#3e2e1f' },
  navItem: { alignItems: 'center' },
  navIcon: { fontSize: 22, color: '#ffebcd' },
  navText: { color: '#ffebcd', fontSize: 12 },
  badge: { position: 'absolute', top: -4, right: -10, backgroundColor: 'red', borderRadius: 10, paddingHorizontal: 6 },
  badgeText: { color: '#fff', fontSize: 10 },
  cartContainer: { flex: 1, backgroundColor: '#4B2E00', padding: 20 },
  cartHeader: { fontSize: 24, color: '#ffebcd', marginBottom: 10 },
  cartItem: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  cartText: { color: '#fff' },
  qtyRow: { flexDirection: 'row', alignItems: 'center' },
  qtyBtn: { fontSize: 22, color: '#ffebcd', marginHorizontal: 10 },
  qty: { color: '#fff' },
  total: { color: '#ffebcd', fontSize: 20, marginTop: 10 },
  closeBtn: { backgroundColor: '#d2691e', padding: 12, borderRadius: 12, alignItems: 'center', marginTop: 10 },
  profileCard: { backgroundColor: '#6F4E37', margin: 20, padding: 20, borderRadius: 16 },
  profileText: { color: '#ffebcd', fontSize: 16, marginBottom: 8 },
});
