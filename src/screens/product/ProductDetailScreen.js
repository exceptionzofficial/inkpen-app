import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Image,
  Dimensions,
  FlatList,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ThemeContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { COLORS } from '../../constants';

const { width } = Dimensions.get('window');

const ProductDetailScreen = ({ route, navigation }) => {
  const { theme, isDark } = useTheme();
  const { addToCart, isInCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { product } = route.params;
  const [activeTab, setActiveTab] = useState('Details');

  const addedToCart = isInCart(product.id);
  const inWishlist = isInWishlist(product.id);

  const screenshots = [
    product.image,
    'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=400&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=400&auto=format&fit=crop',
  ];

  const renderScreenshot = ({ item }) => (
    <View style={styles.screenshotItem}>
      <Image source={{ uri: item }} style={styles.screenshotImg} resizeMode="cover" />
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} backgroundColor={isDark ? theme.card : theme.background} />
      
      {/* PlayStore Style Top Header */}
      <View style={[styles.header, { backgroundColor: theme.card }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerBtn}>
          <Icon name="arrow-left" size={26} color={theme.textPrimary} />
        </TouchableOpacity>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.headerBtn} onPress={() => toggleWishlist(product)}>
            <Icon 
              name={inWishlist ? "heart" : "heart-outline"} 
              size={26} 
              color={inWishlist ? "#E53935" : theme.textPrimary} 
            />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerBtn}>
            <Icon name="dots-vertical" size={26} color={theme.textPrimary} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollPadding}>
        {/* PlayStore Hero Section */}
        <View style={styles.heroSection}>
          <Image source={{ uri: product.image }} style={[styles.appIcon, { backgroundColor: theme.surfaceLight }]} />
          <View style={styles.heroInfo}>
            <Text style={[styles.productTitle, { color: theme.textPrimary }]}>{product.name}</Text>
            <Text style={[styles.sellerName, { color: theme.primary }]}>{product.seller?.name || 'Pro Digital Studio'}</Text>
          </View>
        </View>

        {/* PlayStore Stats Bar */}
        <View style={styles.statsBar}>
          <View style={styles.statItem}>
            <View style={styles.statTop}>
               <Text style={[styles.statValue, { color: theme.textPrimary }]}>{product.rating}</Text>
               <Icon name="star" size={14} color={theme.textPrimary} style={{marginLeft: 2}} />
            </View>
            <Text style={[styles.statLabel, { color: theme.textSecondary }]}>124 reviews</Text>
          </View>
          <View style={[styles.statDivider, { backgroundColor: theme.divider }]} />
          <View style={styles.statItem}>
             <Icon name="download-box-outline" size={22} color={theme.textSecondary} />
             <Text style={[styles.statLabel, { color: theme.textSecondary }]}>15.7 MB</Text>
          </View>
          <View style={[styles.statDivider, { backgroundColor: theme.divider }]} />
          <View style={styles.statItem}>
             <View style={[styles.tagBox, { borderColor: theme.textSecondary }]}>
                <Text style={[styles.tagText, { color: theme.textSecondary }]}>Verified</Text>
             </View>
             <Text style={[styles.statLabel, { color: theme.textSecondary }]}>Safe & Secure</Text>
          </View>
          <View style={[styles.statDivider, { backgroundColor: theme.divider }]} />
          <View style={styles.statItem}>
            <Text style={[styles.statValue, { color: theme.textPrimary }]}>500+</Text>
            <Text style={[styles.statLabel, { color: theme.textSecondary }]}>Sales</Text>
          </View>
        </View>

        {/* PlayStore Action Bar */}
        <View style={styles.actionSection}>
           <TouchableOpacity style={[styles.buyNowBtn, { backgroundColor: theme.primary }]}>
             <Text style={styles.buyNowText}>
               Buy Now • {typeof product.price === 'number' ? `₹${product.price.toLocaleString('en-IN')}` : product.price}
             </Text>
           </TouchableOpacity>
            <TouchableOpacity 
              style={[
                styles.addToCartBtn, 
                { 
                  backgroundColor: addedToCart ? theme.surfaceLight : theme.card, 
                  borderColor: addedToCart ? 'transparent' : theme.border 
                }
              ]}
              onPress={() => !addedToCart && addToCart(product)}
              disabled={addedToCart}
            >
              <Text style={[styles.addToCartText, { color: addedToCart ? theme.textTertiary : theme.primary }]}>
                {addedToCart ? 'Already in cart' : 'Add to cart'}
              </Text>
            </TouchableOpacity>
        </View>
        
        <Text style={[styles.installSubText, { color: theme.textTertiary }]}>Direct digital download available for all devices.</Text>

        {/* Screenshot Gallery (Horizontal Scroll) */}
        <View style={styles.gallerySection}>
           <FlatList
             data={screenshots}
             renderItem={renderScreenshot}
             horizontal
             showsHorizontalScrollIndicator={false}
             keyExtractor={(item, index) => index.toString()}
             contentContainerStyle={{ paddingHorizontal: 20 }}
           />
        </View>

        {/* PlayStore "About this app" */}
        <TouchableOpacity style={[styles.infoRow, { borderTopColor: theme.divider }]}>
          <View style={styles.infoLeft}>
             <Text style={[styles.infoTitle, { color: theme.textPrimary }]}>About this asset</Text>
             <Text style={[styles.infoDesc, { color: theme.textSecondary }]} numberOfLines={2}>
               Premium UI Kit and source code for {product.name}. Includes full commercial license and documentation.
             </Text>
          </View>
          <Icon name="arrow-right" size={24} color={theme.textTertiary} />
        </TouchableOpacity>

        <View style={styles.categoryBadgeRow}>
           <View style={[styles.categoryBadge, { borderColor: theme.divider }]}>
              <Text style={[styles.categoryBadgeText, { color: theme.textSecondary }]}>Business</Text>
           </View>
           <View style={[styles.categoryBadge, { borderColor: theme.divider }]}>
              <Text style={[styles.categoryBadgeText, { color: theme.textSecondary }]}>Design</Text>
           </View>
        </View>

        {/* PlayStore "Data Safety" styled section */}
        <TouchableOpacity style={[styles.infoRow, {borderTopWidth: 0}]}>
          <View style={styles.infoLeft}>
             <Text style={[styles.infoTitle, { color: theme.textPrimary }]}>Source Safety</Text>
             <Text style={[styles.infoDesc, { color: theme.textSecondary }]}>
               Verified by InkPen Studio. No malicious dependencies. Clean & optimized code.
             </Text>
          </View>
          <Icon name="arrow-right" size={24} color={theme.textTertiary} />
        </TouchableOpacity>

        {/* Ratings & Reviews */}
        <View style={styles.reviewsSection}>
           <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Ratings and reviews</Text>
              <Icon name="arrow-right" size={24} color={theme.textTertiary} />
           </View>
            <View style={styles.ratingOverview}>
               <View style={styles.ratingBig}>
                  <Text style={[styles.ratingBigValue, { color: theme.textPrimary }]}>{product.rating}</Text>
                  <View style={styles.starsRow}>
                    {[1,2,3,4,5].map(i => <Icon key={i} name="star" size={14} color="#01875f" />)}
                  </View>
                  <Text style={[styles.totalRatings, { color: theme.textSecondary }]}>124 ratings</Text>
               </View>
              <View style={styles.ratingBars}>
                 {[5,4,3,2,1].map(r => (
                    <View key={r} style={styles.barItem}>
                      <Text style={[styles.barLabel, { color: theme.textSecondary }]}>{r}</Text>
                      <View style={[styles.barBg, { backgroundColor: theme.surfaceLight }]}>
                         <View style={[styles.barFill, {width: r > 3 ? '85%' : '15%'}]} />
                      </View>
                    </View>
                 ))}
              </View>
           </View>
        </View>

        <View style={{height: 100}} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  header: { 
    height: 56, 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between', 
    paddingHorizontal: 12,
    backgroundColor: '#FFF'
  },
  headerBtn: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  headerRight: { flexDirection: 'row' },
  
  scrollPadding: { paddingBottom: 20 },
  
  heroSection: { flexDirection: 'row', padding: 20, paddingTop: 10 },
  appIcon: { width: 72, height: 72, borderRadius: 14, backgroundColor: '#F0F0F0' },
  heroInfo: { flex: 1, marginLeft: 20, justifyContent: 'center' },
  productTitle: { fontSize: 22, fontWeight: '700', color: '#202124' },
  sellerName: { fontSize: 16, color: '#01875f', fontWeight: '600', marginTop: 4 },
  
  statsBar: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center', 
    marginBottom: 25,
    paddingHorizontal: 10
  },
  statItem: { flex: 1, alignItems: 'center' },
  statTop: { flexDirection: 'row', alignItems: 'center' },
  statValue: { fontSize: 14, fontWeight: '700', color: '#202124' },
  statLabel: { fontSize: 12, color: '#5f6368', marginTop: 2 },
  statDivider: { width: 1, height: 24, backgroundColor: '#e8eaed' },
  tagBox: { borderWidth: 1, borderColor: '#5f6368', paddingHorizontal: 4, paddingVertical: 1, borderRadius: 3 },
  tagText: { fontSize: 10, fontWeight: '700', color: '#5f6368' },
  
  actionSection: { paddingHorizontal: 20 },
  buyNowBtn: { 
    backgroundColor: '#01875f', 
    height: 48, 
    borderRadius: 8, 
    alignItems: 'center', 
    justifyContent: 'center',
    marginBottom: 12
  },
  buyNowText: { color: '#FFF', fontSize: 16, fontWeight: '700' },
  addToCartBtn: { 
    backgroundColor: '#FFF', 
    height: 48, 
    borderRadius: 8, 
    alignItems: 'center', 
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#dadce0'
  },
  addToCartText: { color: '#01875f', fontSize: 16, fontWeight: '700' },
  installSubText: { fontSize: 12, color: '#5f6368', textAlign: 'center', marginTop: 12, marginBottom: 25 },
  
  gallerySection: { marginBottom: 30 },
  screenshotItem: { width: 160, height: 280, marginRight: 12, borderRadius: 12, overflow: 'hidden' },
  screenshotImg: { width: '100%', height: '100%' },
  
  infoRow: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    padding: 20, 
    borderTopWidth: 1, 
    borderTopColor: '#e8eaed' 
  },
  infoLeft: { flex: 1, paddingRight: 20 },
  infoTitle: { fontSize: 18, fontWeight: '700', color: '#202124', marginBottom: 8 },
  infoDesc: { fontSize: 14, color: '#5f6368', lineHeight: 20 },
  
  categoryBadgeRow: { flexDirection: 'row', paddingHorizontal: 20, marginBottom: 20 },
  categoryBadge: { 
    borderWidth: 1, 
    borderColor: '#dadce0', 
    paddingHorizontal: 12, 
    paddingVertical: 6, 
    borderRadius: 20, 
    marginRight: 10 
  },
  categoryBadgeText: { fontSize: 13, color: '#5f6368', fontWeight: '500' },
  
  reviewsSection: { padding: 20, borderTopWidth: 1, borderTopColor: '#e8eaed' },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#202124' },
  ratingOverview: { flexDirection: 'row', alignItems: 'center' },
  ratingBig: { width: 120, alignItems: 'center' },
  ratingBigValue: { fontSize: 56, fontWeight: '400', color: '#202124' },
  starsRow: { flexDirection: 'row', marginTop: 4, marginBottom: 4 },
  totalRatings: { fontSize: 12, color: '#5f6368' },
  ratingBars: { flex: 1, marginLeft: 20 },
  barItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 2 },
  barLabel: { fontSize: 12, color: '#5f6368', width: 15 },
  barBg: { flex: 1, height: 10, backgroundColor: '#f1f3f4', borderRadius: 5, marginLeft: 8 },
  barFill: { height: '100%', backgroundColor: '#01875f', borderRadius: 5 }
});

export default ProductDetailScreen;
