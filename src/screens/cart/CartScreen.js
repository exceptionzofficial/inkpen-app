import React, { useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity, StatusBar, Alert, Image,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../../constants';
import { PRODUCTS } from '../../data/mockData';

const CartScreen = ({ navigation }) => {
  const [cartItems, setCartItems] = useState([PRODUCTS[0], PRODUCTS[1]]);

  const subtotal = cartItems.reduce((acc, item) => acc + item.price, 0);

  const handleCheckout = () => {
    Alert.alert('Checkout Success', 'Your order for Tech products has been placed!', [
      { text: 'OK', onPress: () => { setCartItems([]); navigation.navigate('Home'); } }
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF" />
      
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
           <Icon name="arrow-left" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Shopping Cart</Text>
        <TouchableOpacity style={styles.moreBtn}>
          <Icon name="dots-horizontal" size={24} color="#000" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {cartItems.length > 0 ? (
          <>
            <View style={styles.summaryBox}>
               <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Items ({cartItems.length})</Text>
                  <Text style={styles.summaryValue}>₹{subtotal?.toLocaleString('en-IN')}</Text>
               </View>
               <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Tax & Fee</Text>
                  <Text style={styles.summaryValue}>₹0</Text>
               </View>
               <View style={[styles.summaryRow, styles.totalRow]}>
                  <Text style={styles.totalLabel}>Total</Text>
                  <Text style={styles.totalValue}>₹{subtotal?.toLocaleString('en-IN')}</Text>
               </View>
               
               <TouchableOpacity style={styles.checkoutBtn} onPress={handleCheckout}>
                  <Text style={styles.checkoutBtnText}>Checkout</Text>
               </TouchableOpacity>
            </View>

            <View style={styles.itemsSection}>
               <Text style={styles.sectionTitle}>Your Items</Text>
               {cartItems.map((item, i) => (
                 <View key={i} style={styles.cartItem}>
                    <Image source={{ uri: item.image }} style={styles.itemImg} />
                    <View style={styles.itemInfo}>
                       <Text style={styles.itemName} numberOfLines={1}>{item.name}</Text>
                       <Text style={styles.itemPrice}>₹{item.price?.toLocaleString('en-IN')}</Text>
                       <View style={styles.qtyRow}>
                          <TouchableOpacity 
                            style={styles.qtyBtn}
                            onPress={() => setCartItems(cartItems.filter((_, idx) => idx !== i))}
                          >
                             <Icon name="trash-can-outline" size={18} color={COLORS.primary} />
                          </TouchableOpacity>
                          <View style={styles.qtyBox}>
                             <Text style={styles.qtyText}>1</Text>
                          </View>
                          <TouchableOpacity style={styles.qtyBtn}>
                             <Icon name="plus" size={18} color="#000" />
                          </TouchableOpacity>
                       </View>
                    </View>
                 </View>
               ))}
            </View>
          </>
        ) : (
          <View style={styles.emptyCart}>
             <View style={styles.emptyIconWrapper}>
                <Icon name="cart-off" size={60} color="#AAA" />
             </View>
             <Text style={styles.emptyTitle}>Your Cart is Empty</Text>
             <Text style={styles.emptySub}>Looks like you haven't added anything to your cart yet.</Text>
             <TouchableOpacity style={styles.shopBtn} onPress={() => navigation.navigate('Home')}>
                <Text style={styles.shopBtnText}>Start Shopping</Text>
             </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingHorizontal: 20, 
    height: 60,
    backgroundColor: '#FFF'
  },
  backBtn: { width: 40, height: 40, justifyContent: 'center' },
  headerTitle: { fontSize: 20, fontWeight: '800', color: '#000' },
  moreBtn: { width: 40, height: 40, alignItems: 'flex-end', justifyContent: 'center' },
  
  scrollContent: { padding: 20 },
  
  summaryBox: { 
    backgroundColor: '#F5F6FA', 
    borderRadius: 25, 
    padding: 25,
    marginBottom: 30
  },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
  summaryLabel: { fontSize: 14, color: '#666', fontWeight: '500' },
  summaryValue: { fontSize: 16, color: '#000', fontWeight: '700' },
  totalRow: { borderTopWidth: 1, borderTopColor: '#EEE', paddingTop: 15, marginTop: 5 },
  totalLabel: { fontSize: 18, color: '#000', fontWeight: '800' },
  totalValue: { fontSize: 24, color: COLORS.primary, fontWeight: '800' },
  
  checkoutBtn: { 
    backgroundColor: COLORS.primary, 
    height: 55, 
    borderRadius: 15, 
    alignItems: 'center', 
    justifyContent: 'center', 
    marginTop: 20,
    elevation: 4,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8
  },
  checkoutBtnText: { color: '#FFF', fontSize: 18, fontWeight: '700' },
  
  itemsSection: {},
  sectionTitle: { fontSize: 18, fontWeight: '800', color: '#000', marginBottom: 20 },
  cartItem: { 
    flexDirection: 'row', 
    marginBottom: 20, 
    backgroundColor: '#FFF', 
    borderRadius: 20, 
    padding: 15,
    borderWidth: 1,
    borderColor: '#F8F9FE'
  },
  itemImg: { width: 80, height: 80, borderRadius: 15, backgroundColor: '#F8F9FE' },
  itemInfo: { flex: 1, marginLeft: 15 },
  itemName: { fontSize: 16, fontWeight: '700', color: '#000', marginBottom: 5 },
  itemPrice: { fontSize: 15, fontWeight: '800', color: COLORS.primary, marginBottom: 12 },
  
  qtyRow: { flexDirection: 'row', alignItems: 'center' },
  qtyBtn: { width: 32, height: 32, borderRadius: 8, backgroundColor: '#F5F6FA', alignItems: 'center', justifyContent: 'center' },
  qtyBox: { marginHorizontal: 15 },
  qtyText: { fontSize: 16, fontWeight: '700', color: '#000' },

  emptyCart: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: 80 },
  emptyIconWrapper: { 
    width: 120, 
    height: 120, 
    borderRadius: 60, 
    backgroundColor: '#F5F6FA', 
    alignItems: 'center', 
    justifyContent: 'center',
    marginBottom: 30
  },
  emptyTitle: { fontSize: 22, fontWeight: '800', color: '#000', marginBottom: 10 },
  emptySub: { fontSize: 14, color: '#888', textAlign: 'center', paddingHorizontal: 40, lineHeight: 22, marginBottom: 40 },
  shopBtn: { 
    backgroundColor: '#000', 
    paddingHorizontal: 30, 
    height: 55, 
    borderRadius: 15, 
    alignItems: 'center', 
    justifyContent: 'center' 
  },
  shopBtnText: { color: '#FFF', fontSize: 16, fontWeight: '700' }
});

export default CartScreen;
