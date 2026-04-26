import React, { useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity, StatusBar, Image,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ThemeContext';
import { useWishlist } from '../../context/WishlistContext';
import { COLORS } from '../../constants';
import { PRODUCTS } from '../../data/mockData';

const CategoryDetailScreen = ({ route, navigation }) => {
  const { theme, isDark } = useTheme();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { category } = route.params;
  const [selectedSub, setSelectedSub] = useState('all');

  const catProducts = PRODUCTS.filter(p => p.categoryId === category.id);
  const filtered = selectedSub === 'all' ? catProducts : catProducts.filter(p => p.subcategoryId === selectedSub);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} backgroundColor={isDark ? theme.card : theme.background} />
      
      {/* Premium Header */}
      <View style={[styles.header, { backgroundColor: theme.card, borderBottomColor: theme.border }]}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Icon name="arrow-left" size={24} color={theme.textPrimary} />
        </TouchableOpacity>
        <View style={styles.headerInfo}>
          <Text style={[styles.headerTitle, { color: theme.textPrimary }]}>{category.name}</Text>
          <Text style={[styles.productCount, { color: theme.textSecondary }]}>{category.productCount} assets available</Text>
        </View>
        <TouchableOpacity style={styles.searchBtn} onPress={() => navigation.navigate('Search')}>
          <Icon name="magnify" size={24} color={theme.textPrimary} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Banner with card style */}
        <View style={styles.bannerContainer}>
          <Image source={{ uri: category.image }} style={styles.banner} />
          <View style={styles.bannerOverlay}>
            <Text style={styles.bannerText}>Premium {category.name} for your next project</Text>
          </View>
        </View>

        {/* Subcategory scroll */}
        <View style={styles.filterSection}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.subScroll}>
            <TouchableOpacity 
              style={[styles.subChip, { backgroundColor: selectedSub === 'all' ? theme.primary : theme.surfaceLight }]} 
              onPress={() => setSelectedSub('all')}
            >
              <Text style={[styles.subText, { color: selectedSub === 'all' ? '#FFF' : theme.textSecondary }]}>All</Text>
            </TouchableOpacity>
            {category.subcategories && category.subcategories.map(sub => (
              <TouchableOpacity 
                  key={sub.id} 
                  style={[styles.subChip, { backgroundColor: selectedSub === sub.id ? theme.primary : theme.surfaceLight }]}
                  onPress={() => setSelectedSub(sub.id)}
              >
                <Text style={[styles.subText, { color: selectedSub === sub.id ? '#FFF' : theme.textSecondary }]}>{sub.name}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Product Grid */}
        <View style={styles.productGrid}>
          {filtered.map(p => (
            <TouchableOpacity 
              key={p.id} 
              style={[styles.pCard, { backgroundColor: theme.card, borderColor: theme.border }]}
              onPress={() => navigation.navigate('ProductDetail', { product: p })}
            >
              <View>
                <Image source={{ uri: p.image }} style={styles.pImg} />
                <TouchableOpacity 
                  style={styles.pHeart} 
                  onPress={() => toggleWishlist(p)}
                >
                  <Icon 
                    name={isInWishlist(p.id) ? "heart" : "heart-outline"} 
                    size={16} 
                    color={isInWishlist(p.id) ? "#E53935" : "#666"} 
                  />
                </TouchableOpacity>
              </View>
              <View style={styles.pBody}>
                <Text style={[styles.pName, { color: theme.textPrimary }]} numberOfLines={1}>{p.name}</Text>
                <View style={styles.pFooter}>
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

        <View style={{ height: 50 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  header: { 
    height: 70, 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingHorizontal: 20, 
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F8F9FE',
  },
  backBtn: { width: 40, height: 40, justifyContent: 'center' },
  headerInfo: { flex: 1, marginLeft: 10 },
  headerTitle: { fontSize: 18, fontWeight: '800', color: '#000' },
  productCount: { fontSize: 12, color: '#888', marginTop: 2 },
  searchBtn: { width: 40, height: 40, alignItems: 'flex-end', justifyContent: 'center' },
  
  scrollContent: { padding: 20 },
  bannerContainer: { width: '100%', height: 160, borderRadius: 25, overflow: 'hidden', marginBottom: 25 },
  banner: { width: '100%', height: '100%', resizeMode: 'cover' },
  bannerOverlay: { 
    position: 'absolute', 
    bottom: 0, 
    left: 0, 
    right: 0, 
    backgroundColor: 'rgba(0,0,0,0.3)', 
    padding: 20 
  },
  bannerText: { color: '#FFF', fontSize: 16, fontWeight: '700' },
  
  filterSection: { marginBottom: 25 },
  subScroll: { paddingVertical: 5 },
  subChip: { 
    paddingHorizontal: 20, 
    paddingVertical: 10, 
    backgroundColor: '#F5F6FA', 
    borderRadius: 20, 
    marginRight: 10,
  },
  subChipActive: { backgroundColor: COLORS.primary },
  subText: { fontSize: 14, color: '#666', fontWeight: '600' },
  subTextActive: { color: '#FFF' },

  productGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  pCard: { 
    width: '48%', 
    backgroundColor: '#FFF', 
    borderRadius: 20, 
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#F8F9FE',
    overflow: 'hidden'
  },
  pImg: { width: '100%', height: 140, resizeMode: 'cover' },
  pBody: { padding: 12 },
  pName: { fontSize: 14, fontWeight: '700', marginBottom: 8 },
  pFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  pPrice: { fontSize: 15, fontWeight: '800', color: COLORS.primary },
  pRating: { flexDirection: 'row', alignItems: 'center' },
  pRatingText: { fontSize: 12, fontWeight: '700', marginLeft: 4 },
  pHeart: { position: 'absolute', top: 10, right: 10, backgroundColor: 'rgba(255,255,255,0.9)', padding: 6, borderRadius: 15 },
});

export default CategoryDetailScreen;
