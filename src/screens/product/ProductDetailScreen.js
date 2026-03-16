import React, { useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity, StatusBar, Image,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../../constants';

const ProductDetailScreen = ({ route, navigation }) => {
  const { product } = route.params;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Icon name="arrow-left" size={24} color="#000" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.moreBtn}>
          <Icon name="dots-horizontal" size={24} color="#000" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Main Product Image with rounded background as per Figma */}
        <View style={styles.imageContainer}>
          <Image source={{ uri: product.image }} style={styles.mainImage} />
        </View>

        <View style={styles.content}>
          <View style={styles.titleRow}>
            <Text style={styles.productName}>{product.name}</Text>
            <Text style={styles.price}>${product.price / 1000}</Text>
          </View>

          <View style={styles.sellerRow}>
            <View style={styles.sellerBadge}>
               <Icon name="check-circle" size={16} color={COLORS.secondary} />
               <Text style={styles.sellerName}>{product.seller.name}</Text>
               <Icon name="check-decagram" size={16} color="#4FC3F7" />
            </View>
            <View style={styles.ratingBox}>
               <View style={styles.stars}>
                 {[1,2,3,4,5].map(s => <Icon key={s} name="star" size={12} color="#FFC107" />)}
               </View>
               <Text style={styles.reviewCount}>120</Text>
            </View>
          </View>

          <View style={styles.statsRow}>
             <View style={styles.statItem}>
                <Icon name="eye-outline" size={16} color="#888" />
                <Text style={styles.statText}>690 Sales</Text>
             </View>
             <View style={styles.statItem}>
                <Icon name="star-outline" size={16} color="#888" />
                <Text style={styles.statText}>4.9</Text>
             </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.actions}>
            <TouchableOpacity style={styles.buyBtn} onPress={() => navigation.navigate('Cart')}>
              <Text style={styles.buyBtnText}>Buy Now</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.msgBtn} onPress={() => navigation.navigate('Chat')}>
              <Text style={styles.msgBtnText}>Message</Text>
            </TouchableOpacity>
          </View>

          {/* Description */}
          <View style={styles.descSection}>
            <Text style={styles.sectionTitle}>Description</Text>
            <Text style={styles.description}>
               {product.name} is a high-quality UI kit designed to help you create your next {product.categoryId === 'cat_1' ? 'mobile application' : 'web platform'}. 
               It comes with 330+ modern screens, dark & light mode, and is fully customizable.
            </Text>
          </View>
        </View>

        <View style={{ height: 50 }} />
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
    height: 60 
  },
  backBtn: { width: 40, height: 40, justifyContent: 'center' },
  moreBtn: { width: 40, height: 40, alignItems: 'flex-end', justifyContent: 'center' },
  
  imageContainer: { 
    width: '100%', 
    height: 300, 
    backgroundColor: '#F8F9FE', 
    alignItems: 'center', 
    justifyContent: 'center',
    padding: 20
  },
  mainImage: { width: '80%', height: '80%', resizeMode: 'contain' },
  
  content: { padding: 25 },
  titleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 15 },
  productName: { fontSize: 24, fontWeight: '800', color: '#000', flex: 1, marginRight: 10 },
  price: { fontSize: 24, fontWeight: '800', color: COLORS.primary },
  
  sellerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  sellerBadge: { flexDirection: 'row', alignItems: 'center' },
  sellerName: { fontSize: 14, fontWeight: '600', color: '#666', marginHorizontal: 6 },
  ratingBox: { flexDirection: 'row', alignItems: 'center' },
  stars: { flexDirection: 'row', marginRight: 5 },
  reviewCount: { fontSize: 12, color: '#AAA' },
  
  statsRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 30 },
  statItem: { flexDirection: 'row', alignItems: 'center', marginRight: 20 },
  statText: { fontSize: 13, color: '#888', marginLeft: 5 },
  
  actions: { marginBottom: 30 },
  buyBtn: { 
    backgroundColor: COLORS.primary, 
    height: 55, 
    borderRadius: 15, 
    alignItems: 'center', 
    justifyContent: 'center', 
    marginBottom: 15,
    elevation: 4,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8
  },
  buyBtnText: { color: '#FFF', fontSize: 16, fontWeight: '700' },
  msgBtn: { 
    backgroundColor: '#FFF', 
    height: 55, 
    borderRadius: 15, 
    alignItems: 'center', 
    justifyContent: 'center', 
    borderWidth: 1, 
    borderColor: '#CCC' 
  },
  msgBtnText: { color: '#000', fontSize: 16, fontWeight: '600' },
  
  descSection: {},
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#000', marginBottom: 10 },
  description: { fontSize: 14, color: '#666', lineHeight: 22 }
});

export default ProductDetailScreen;
