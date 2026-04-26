import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Image,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ThemeContext';
import { useCart } from '../../context/CartContext';
import { COLORS } from '../../constants';

const { width } = Dimensions.get('window');

const CartScreen = ({ navigation }) => {
  const { theme, isDark } = useTheme();
  const { cartItems, removeFromCart, cartTotal, clearCart } = useCart();

  const renderEmptyCart = () => (
    <View style={styles.emptyContainer}>
      <Icon name="cart-off" size={100} color={theme.textTertiary} />
      <Text style={[styles.emptyTitle, { color: theme.textPrimary }]}>Your cart is empty</Text>
      <Text style={[styles.emptySubtitle, { color: theme.textSecondary }]}>
        Looks like you haven't added anything to your cart yet.
      </Text>
      <TouchableOpacity
        style={[styles.shopBtn, { backgroundColor: theme.primary }]}
        onPress={() => navigation.navigate('Marketplace')}
      >
        <Text style={styles.shopBtnText}>Start Shopping</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} backgroundColor={theme.background} />
      
      {/* Header */}
      <View style={[styles.header, { backgroundColor: theme.card, borderBottomColor: theme.border }]}>
        <Text style={[styles.headerTitle, { color: theme.textPrimary }]}>My Cart</Text>
        {cartItems.length > 0 && (
          <TouchableOpacity onPress={clearCart}>
            <Text style={[styles.clearText, { color: theme.primary }]}>Clear All</Text>
          </TouchableOpacity>
        )}
      </View>

      {cartItems.length === 0 ? (
        renderEmptyCart()
      ) : (
        <>
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
            {cartItems.map((item) => (
              <View key={item.id} style={[styles.cartItem, { backgroundColor: theme.card, borderColor: theme.border }]}>
                <Image source={{ uri: item.image }} style={styles.itemImg} />
                <View style={styles.itemInfo}>
                  <Text style={[styles.itemName, { color: theme.textPrimary }]} numberOfLines={1}>
                    {item.name}
                  </Text>
                  <Text style={[styles.itemCreator, { color: theme.textSecondary }]}>
                    by {item.creator || 'InkPen Studio'}
                  </Text>
                  <Text style={[styles.itemPrice, { color: theme.primary }]}>
                    ₹{item.price?.toLocaleString('en-IN')}
                  </Text>
                </View>
                <TouchableOpacity
                  style={[styles.removeBtn, { backgroundColor: theme.surfaceLight }]}
                  onPress={() => removeFromCart(item.id)}
                >
                  <Icon name="trash-can-outline" size={22} color={theme.primary} />
                </TouchableOpacity>
              </View>
            ))}

            {/* Order Summary */}
            <View style={[styles.summaryBox, { backgroundColor: theme.card, borderColor: theme.border }]}>
              <Text style={[styles.summaryTitle, { color: theme.textPrimary }]}>Order Summary</Text>
              <View style={styles.summaryRow}>
                <Text style={[styles.summaryLabel, { color: theme.textSecondary }]}>Subtotal</Text>
                <Text style={[styles.summaryValue, { color: theme.textPrimary }]}>₹{cartTotal.toLocaleString('en-IN')}</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={[styles.summaryLabel, { color: theme.textSecondary }]}>Tax (18% GST)</Text>
                <Text style={[styles.summaryValue, { color: theme.textPrimary }]}>₹{(cartTotal * 0.18).toLocaleString('en-IN')}</Text>
              </View>
              <View style={[styles.divider, { backgroundColor: theme.divider }]} />
              <View style={styles.summaryRow}>
                <Text style={[styles.totalLabel, { color: theme.textPrimary }]}>Total Amount</Text>
                <Text style={[styles.totalValue, { color: theme.primary }]}>₹{(cartTotal * 1.18).toLocaleString('en-IN')}</Text>
              </View>
            </View>

            <View style={{ height: 40 }} />
          </ScrollView>

          {/* Checkout Button */}
          <View style={[styles.footer, { backgroundColor: theme.card, borderTopColor: theme.border }]}>
            <TouchableOpacity style={[styles.checkoutBtn, { backgroundColor: theme.primary }]}>
              <Text style={styles.checkoutText}>Proceed to Checkout</Text>
              <Icon name="arrow-right" size={20} color="#FFF" style={{ marginLeft: 10 }} />
            </TouchableOpacity>
          </View>
        </>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    borderBottomWidth: 1,
  },
  headerTitle: { fontSize: 20, fontWeight: '800' },
  clearText: { fontSize: 14, fontWeight: '600' },
  
  scrollContent: { padding: 20 },
  
  cartItem: {
    flexDirection: 'row',
    padding: 12,
    borderRadius: 20,
    marginBottom: 15,
    borderWidth: 1,
    alignItems: 'center',
  },
  itemImg: { width: 70, height: 70, borderRadius: 15, backgroundColor: '#F0F0F0' },
  itemInfo: { flex: 1, marginLeft: 15 },
  itemName: { fontSize: 16, fontWeight: '700', marginBottom: 4 },
  itemCreator: { fontSize: 12, marginBottom: 6 },
  itemPrice: { fontSize: 16, fontWeight: '800' },
  removeBtn: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  
  summaryBox: { padding: 20, borderRadius: 25, borderWidth: 1, marginTop: 10 },
  summaryTitle: { fontSize: 18, fontWeight: '800', marginBottom: 15 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  summaryLabel: { fontSize: 14, fontWeight: '500' },
  summaryValue: { fontSize: 14, fontWeight: '700' },
  divider: { height: 1, marginVertical: 15 },
  totalLabel: { fontSize: 16, fontWeight: '800' },
  totalValue: { fontSize: 20, fontWeight: '900' },
  
  footer: { padding: 20, borderTopWidth: 1 },
  checkoutBtn: { 
    height: 55, 
    borderRadius: 16, 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5
  },
  checkoutText: { color: '#FFF', fontSize: 16, fontWeight: '800' },
  
  emptyContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 40 },
  emptyTitle: { fontSize: 22, fontWeight: '800', marginTop: 20, marginBottom: 10 },
  emptySubtitle: { fontSize: 14, textAlign: 'center', lineHeight: 20, marginBottom: 30 },
  shopBtn: { paddingHorizontal: 30, height: 50, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  shopBtnText: { color: '#FFF', fontSize: 15, fontWeight: '700' }
});

export default CartScreen;
