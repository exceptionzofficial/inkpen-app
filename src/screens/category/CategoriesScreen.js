import React, { useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity, StatusBar, Image, TextInput,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ThemeContext';
import { useCart } from '../../context/CartContext';
import { COLORS } from '../../constants';
import { PRODUCTS } from '../../data/mockData';

const CategoriesScreen = ({ navigation }) => {
  const { theme, isDark } = useTheme();
  const { cartItems } = useCart();
  const [search, setSearch] = useState('');

  const categories = [
    { id: 'cat_1', name: 'Apps', icon: 'cellphone-link', color: '#FFFFFF' },
    { id: 'cat_2', name: 'Websites', icon: 'monitor', color: '#FFFFFF' },
    { id: 'cat_3', name: 'Logos', icon: 'shape-outline', color: '#FFFFFF' },
    { id: 'cat_4', name: 'Graphics', icon: 'palette-outline', color: '#FFFFFF' },
    { id: 'cat_5', name: 'Automation', icon: 'robot-outline', color: '#FFFFFF' },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} backgroundColor={theme.background} />

      {/* Simplified Header */}
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <View style={[styles.searchSection, { backgroundColor: theme.surfaceLight }]}>
            <Icon name="magnify" size={22} color={theme.textTertiary} style={styles.searchIcon} />
            <TextInput
              placeholder="Search Marketplace"
              placeholderTextColor={theme.textTertiary}
              value={search}
              onChangeText={setSearch}
              style={[styles.searchInput, { color: theme.textPrimary }]}
            />
          </View>
          <TouchableOpacity 
            style={styles.bellBtn}
            onPress={() => navigation.navigate('Cart')}
          >
            <Icon name="cart-outline" size={26} color={theme.textPrimary} />
            {cartItems.length > 0 && (
              <View style={[styles.bellBadge, { backgroundColor: theme.primary }]}>
                <Text style={styles.badgeText}>{cartItems.length}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Category Grid */}
        <View style={styles.catGrid}>
          {categories.map(cat => (
            <TouchableOpacity
              key={cat.id}
              style={styles.catCard}
              onPress={() => {
                if (cat.name === 'Apps') {
                  navigation.navigate('MobileAppCategories');
                } else if (cat.name === 'Websites') {
                  navigation.navigate('WebsiteCategories');
                } else {
                  navigation.navigate('CategoryDetail', { category: cat });
                }
              }}
            >
              <View style={[styles.catIconBox, { backgroundColor: isDark ? theme.surfaceLight : cat.color, borderColor: theme.primary, borderWidth: 1 }]}>
                <Icon
                  name={cat.icon}
                  size={30}
                  color="#43A047"
                />
              </View>
              <Text style={[styles.catName, { color: theme.textSecondary }]}>{cat.name}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Featured Products</Text>
          <TouchableOpacity><Text style={[styles.moreLink, { color: theme.textTertiary }]}>More {'>'}</Text></TouchableOpacity>
        </View>

        {/* Featured Products list */}
        <View style={styles.featuredList}>
          {PRODUCTS.map(p => (
            <TouchableOpacity
              key={p.id}
              style={[styles.productRow, { backgroundColor: theme.card, borderColor: theme.border }]}
              onPress={() => navigation.navigate('ProductDetail', { product: p })}
            >
              <Image source={{ uri: p.image }} style={[styles.productImg, { backgroundColor: theme.surfaceLight }]} />
              <View style={styles.productInfo}>
                <Text style={[styles.pName, { color: theme.textPrimary }]}>{p.name}</Text>
                <View style={styles.pMeta}>
                  <Text style={[styles.pPrice, { color: theme.primary }]}>₹{p.price?.toLocaleString('en-IN')}</Text>
                  <View style={styles.pRating}>
                    <Icon name="star" size={14} color="#FFC107" />
                    <Text style={[styles.pRatingText, { color: theme.textPrimary }]}>{p.rating}</Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  scrollContent: { paddingBottom: 20 },
  header: { padding: 20, paddingTop: 10 },
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  userSection: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 45, height: 45, borderRadius: 22.5, backgroundColor: '#EEE' },
  welcomeTextWrapper: { marginLeft: 12 },
  welcomeTitle: { fontSize: 16, fontWeight: '700', color: '#000' },
  subtitle: { fontSize: 12, color: '#888', marginTop: 2 },
  bellBtn: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },

  header: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 15 },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  bellBtn: { width: 45, height: 45, alignItems: 'flex-end', justifyContent: 'center' },
  bellBadge: {
    position: 'absolute',
    top: 5,
    right: 5,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 2,
  },
  badgeText: {
    color: '#FFF',
    fontSize: 9,
    fontWeight: '900',
  },
  searchSection: {
    flex: 1,
    height: 48,
    backgroundColor: '#F5F6FA',
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    marginRight: 10
  },
  searchIcon: { marginRight: 10 },
  searchInput: { flex: 1, fontSize: 16, color: '#000' },

  catGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 15,
    justifyContent: 'space-between',
    marginBottom: 20
  },
  catCard: {
    width: '18%',
    alignItems: 'center',
    marginBottom: 15
  },
  catIconBox: {
    width: 60,
    height: 55,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8
  },
  catName: { fontSize: 11, color: '#555', fontWeight: '600', textAlign: 'center' },

  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginBottom: 15 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#000' },
  moreLink: { color: '#888', fontSize: 12 },

  featuredList: { paddingHorizontal: 20 },
  productRow: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#F0F0F0',
    alignItems: 'center'
  },
  productImg: { width: 70, height: 70, borderRadius: 15, backgroundColor: '#F8F9FE' },
  productInfo: { flex: 1, marginLeft: 15 },
  pName: { fontSize: 15, fontWeight: '700', color: '#000', marginBottom: 5 },
  pMeta: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  pPrice: { fontSize: 16, fontWeight: '800', color: COLORS.primary },
  pRating: { flexDirection: 'row', alignItems: 'center' },
  pRatingText: { fontSize: 13, fontWeight: '600', color: '#000', marginLeft: 4 }
});

export default CategoriesScreen;
