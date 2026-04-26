import React, { useRef, useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  FlatList,
  Dimensions,
  Animated,
  Image,
  TextInput,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ThemeContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { COLORS } from '../../constants';
import { PRODUCTS } from '../../data/mockData';

const BANNER_1 = require('../../assets/banner1.jpg');

const { width } = Dimensions.get('window');
const BANNER_WIDTH = width - 40; // 20px padding on each side

// Banner data — only banner1 exists, others use same image as placeholder
const BANNERS = [
  { id: 1, image: BANNER_1 },
  { id: 2, image: BANNER_1 },
  { id: 3, image: BANNER_1 },
  { id: 4, image: BANNER_1 },
];

const CATEGORIES = [
  {
    id: 1,
    name: 'Apps',
    icon: 'cellphone-link',
    bgColor: '#FFFFFF',
  },
  {
    id: 2,
    name: 'Websites',
    icon: 'monitor',
    bgColor: '#FFFFFF',
  },
  {
    id: 3,
    name: 'Logos',
    icon: 'shape-outline',
    bgColor: '#FFFFFF',
  },
  {
    id: 4,
    name: 'Graphics',
    icon: 'palette-outline',
    bgColor: '#FFFFFF',
  },
  {
    id: 5,
    name: 'Automations',
    icon: 'robot-outline',
    bgColor: '#FFFFFF',
  },
];

const FEATURED_PRODUCTS = [
  {
    id: 'fp1',
    name: 'Music App UI Kit',
    price: 14999,
    creator: 'CreativeWave',
    rating: 4,
    reviews: 48,
    image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=400&auto=format&fit=crop',
  },
  {
    id: 'fp2',
    name: 'Portfolio Website',
    price: 18500,
    creator: 'Web Craft',
    rating: 4,
    reviews: 48,
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=400&auto=format&fit=crop',
  },
  {
    id: 'fp3',
    name: 'Music App Pro',
    price: 2499,
    creator: 'AppStudio',
    rating: 5,
    reviews: 32,
    image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=400&auto=format&fit=crop',
  },
  {
    id: 'fp4',
    name: 'Dashboard Kit',
    price: 12400,
    creator: 'UIGeeks',
    rating: 4,
    reviews: 56,
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=400&auto=format&fit=crop',
  },
];

const TRENDING_NOW = [
  {
    id: 'tn1',
    name: 'Fitness Tracking App',
    price: 12999,
    creator: 'FitTech',
    rating: 4.8,
    reviews: 124,
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=400&auto=format&fit=crop',
  },
  {
    id: 'tn2',
    name: 'E-commerce Theme',
    price: 8999,
    creator: 'ShopifyMasters',
    rating: 4.5,
    reviews: 89,
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=400&auto=format&fit=crop',
  },
  {
    id: 'tn3',
    name: 'Task Manager Pro',
    price: 5499,
    creator: 'ProductivityX',
    rating: 4.7,
    reviews: 56,
    image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?q=80&w=400&auto=format&fit=crop',
  },
];

const BUDGET_PICKS = [
  {
    id: 'bp1',
    name: 'Simple Icon Pack',
    price: 499,
    creator: 'PixelArt',
    rating: 4.2,
    reviews: 210,
    image: 'https://images.unsplash.com/photo-1614850523296-e811cf7eeea4?q=80&w=400&auto=format&fit=crop',
  },
  {
    id: 'bp2',
    name: 'Minimalist Landing Page',
    price: 999,
    creator: 'DesignSimplified',
    rating: 4.4,
    reviews: 45,
    image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=400&auto=format&fit=crop',
  },
  {
    id: 'bp3',
    name: 'Instagram Templates',
    price: 299,
    creator: 'SocialBoost',
    rating: 4.6,
    reviews: 130,
    image: 'https://images.unsplash.com/photo-1611162616475-46b635cbca86?q=80&w=400&auto=format&fit=crop',
  },
];

const RISING_CREATORS = [
  {
    id: 'rc1',
    name: 'Alex Rivera',
    handle: 'ModernUI Expert',
    avatar: 'https://i.pravatar.cc/150?u=alex',
  },
  {
    id: 'rc2',
    name: 'Sasha Chen',
    handle: 'Animation Guru',
    avatar: 'https://i.pravatar.cc/150?u=sasha',
  },
  {
    id: 'rc3',
    name: 'Liam Foster',
    handle: 'Back-end Pro',
    avatar: 'https://i.pravatar.cc/150?u=liam',
  },
];

const FREEBIES = [
  {
    id: 'fb1',
    name: 'Free Food App Template',
    price: 0,
    creator: 'InkPenEx',
    rating: 4.9,
    reviews: 350,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=400&auto=format&fit=crop',
  },
  {
    id: 'fb2',
    name: 'UI Wireframe Kit',
    price: 0,
    creator: 'DesignersCollective',
    rating: 4.8,
    reviews: 420,
    image: 'https://images.unsplash.com/photo-1541462608141-ad4d4f94b1a7?q=80&w=400&auto=format&fit=crop',
  },
  {
    id: 'fb3',
    name: 'Vector Illustration Pack',
    price: 0,
    creator: 'ArtLife',
    rating: 4.7,
    reviews: 180,
    image: 'https://images.unsplash.com/photo-1557683316-973673baf926?q=80&w=400&auto=format&fit=crop',
  },
];

const RECENTLY_UPDATED = [
  {
    id: 'ru1',
    name: 'CRM Dashboard v2.0',
    price: 24500,
    creator: 'EnterpriseDev',
    rating: 4.9,
    reviews: 78,
    image: 'https://images.unsplash.com/photo-1551288049-bbbda536339a?q=80&w=400&auto=format&fit=crop',
  },
  {
    id: 'ru2',
    name: 'Crypto Exchange UI',
    price: 32000,
    creator: 'BlockDevs',
    rating: 4.5,
    reviews: 42,
    image: 'https://images.unsplash.com/photo-1621761191319-c6fb62004040?q=80&w=400&auto=format&fit=crop',
  },
  {
    id: 'ru3',
    name: 'Blog Theme (New!)',
    price: 4500,
    creator: 'ContentMasters',
    rating: 4.3,
    reviews: 24,
    image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=400&auto=format&fit=crop',
  },
];

const TOP_CREATORS = [
  {
    id: 'tc1',
    name: "David's Design",
    handle: 'Top UI & Flat',
    avatar: 'https://i.pravatar.cc/150?u=david',
  },
  {
    id: 'tc2',
    name: 'PixelPerfect',
    handle: 'Creative Studio',
    avatar: 'https://i.pravatar.cc/150?u=pixel',
  },
  {
    id: 'tc3',
    name: 'Shara.J',
    handle: 'Top UI Design',
    avatar: 'https://i.pravatar.cc/150?u=shara',
  },
  {
    id: 'tc4',
    name: 'MikeArt',
    handle: 'Illustration',
    avatar: 'https://i.pravatar.cc/150?u=mike',
  },
];

const HomeScreen = ({ navigation }) => {
  const { theme, isDark } = useTheme();
  const { cartItems } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [search, setSearch] = useState('');
  const [activeBanner, setActiveBanner] = useState(0);
  const bannerRef = useRef(null);
  const timerRef = useRef(null);

  // Auto-scroll banners every 3 seconds
  useEffect(() => {
    startAutoScroll();
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  const startAutoScroll = () => {
    timerRef.current = setInterval(() => {
      setActiveBanner(prev => {
        const next = (prev + 1) % BANNERS.length;
        bannerRef.current?.scrollToOffset({
          offset: next * BANNER_WIDTH,
          animated: true,
        });
        return next;
      });
    }, 3000);
  };

  const onBannerScroll = event => {
    const index = Math.round(
      event.nativeEvent.contentOffset.x / BANNER_WIDTH,
    );
    setActiveBanner(index);
  };

  const onBannerTouchStart = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
  };

  const onBannerTouchEnd = () => {
    startAutoScroll();
  };

  const renderStars = count => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      stars.push(
        <Icon
          key={i}
          name={i < count ? 'star' : 'star-outline'}
          size={14}
          color="#FFC107"
        />,
      );
    }
    return stars;
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} backgroundColor={theme.background} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* ── Header ── */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <View style={styles.userSection}>
              <Image
                source={{ uri: 'https://i.pravatar.cc/100?u=jacob' }}
                style={styles.avatar}
              />
              <Text style={[styles.welcomeTitle, { color: theme.textPrimary }]}>
                Welcome to InkPen, Jacob!
              </Text>
            </View>
            <TouchableOpacity 
              style={styles.bellBtn}
              onPress={() => navigation.navigate('MainTabs', { screen: 'Cart' })}
            >
              <Icon name="cart-outline" size={26} color={theme.textPrimary} />
              {cartItems.length > 0 && (
                <View style={[styles.bellBadge, { backgroundColor: theme.primary }]}>
                  <Text style={styles.badgeText}>{cartItems.length}</Text>
                </View>
              )}
            </TouchableOpacity>
          </View>

          {/* ── Search Bar ── */}
          <View style={[styles.searchSection, { backgroundColor: theme.surfaceLight }]}>
            <Icon
              name="magnify"
              size={20}
              color={theme.textTertiary}
              style={styles.searchIcon}
            />
            <TextInput
              placeholder="Search"
              placeholderTextColor={theme.textTertiary}
              value={search}
              onChangeText={setSearch}
              style={[styles.searchInput, { color: theme.textPrimary }]}
            />
          </View>
        </View>

        {/* ── Category Row ── */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.catRow}>
          {CATEGORIES.map(cat => (
            <TouchableOpacity 
              key={cat.id} 
              style={styles.catItem}
              onPress={() => {
                if (cat.name === 'Apps') {
                  navigation.navigate('MobileAppCategories');
                } else if (cat.name === 'Websites') {
                  navigation.navigate('WebsiteCategories');
                } else {
                  // Fallback for other categories if needed
                  navigation.navigate('CategoryDetail', { category: cat });
                }
              }}
            >
              <View style={[styles.catIconBox, { backgroundColor: isDark ? theme.surfaceLight : cat.bgColor, borderColor: theme.primary, borderWidth: 1 }]}>
                <Icon
                  name={cat.icon}
                  size={30}
                  color="#43A047"
                />
              </View>
              <Text style={[styles.catName, { color: theme.textSecondary }]}>{cat.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* ── Banner Carousel ── */}
        <View style={styles.bannerContainer}>
          <FlatList
            ref={bannerRef}
            data={BANNERS}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={onBannerScroll}
            onTouchStart={onBannerTouchStart}
            onTouchEnd={onBannerTouchEnd}
            keyExtractor={item => item.id.toString()}
            snapToInterval={BANNER_WIDTH}
            decelerationRate="fast"
            contentContainerStyle={{ paddingHorizontal: 0 }}
            renderItem={({ item }) => (
              <View style={styles.bannerSlide}>
                <Image
                  source={item.image}
                  style={styles.bannerImage}
                  resizeMode="cover"
                />
              </View>
            )}
          />
          {/* Dot indicators */}
          <View style={styles.dotsRow}>
            {BANNERS.map((_, i) => (
              <View
                key={i}
                style={[
                  styles.dot,
                  activeBanner === i ? styles.dotActive : [styles.dotInactive, { backgroundColor: theme.divider }],
                ]}
              />
            ))}
          </View>
        </View>

        {/* ── Trending Now ── */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Trending Now</Text>
          <TouchableOpacity>
            <Text style={[styles.moreLink, { color: theme.textTertiary }]}>More {'>'}</Text>
          </TouchableOpacity>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.featuredRow}>
          {TRENDING_NOW.map(p => (
              <TouchableOpacity
                key={p.id}
                style={[styles.productCard, { backgroundColor: theme.card, borderColor: theme.border }]}
              activeOpacity={0.85}
              onPress={() => navigation.navigate('ProductDetail', { product: p })}>
              <Image source={{ uri: p.image }} style={styles.productImg} />
              <View style={styles.productBody}>
                <View style={styles.pHeaderRow}>
                  <Text style={[styles.pName, { color: theme.textPrimary }]} numberOfLines={1}>
                    {p.name}
                  </Text>
                  <TouchableOpacity onPress={() => toggleWishlist(p)}>
                    <Icon 
                      name={isInWishlist(p.id) ? "heart" : "heart-outline"} 
                      size={18} 
                      color={isInWishlist(p.id) ? "#E53935" : theme.textTertiary} 
                    />
                  </TouchableOpacity>
                </View>
                <Text style={[styles.pMeta, { color: theme.textSecondary }]} numberOfLines={1}>
                  ₹{p.price?.toLocaleString('en-IN')} approx · {p.creator}
                </Text>
                <View style={styles.ratingRow}>
                  {renderStars(p.rating)}
                  <Text style={[styles.pReviews, { color: theme.textTertiary }]}> {p.reviews}</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* ── Featured Products ── */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Featured Products</Text>
          <TouchableOpacity>
            <Text style={[styles.moreLink, { color: theme.textTertiary }]}>More {'>'}</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.featuredRow}>
          {FEATURED_PRODUCTS.map(p => (
              <TouchableOpacity
                key={p.id}
                style={[styles.productCard, { backgroundColor: theme.card, borderColor: theme.border }]}
              activeOpacity={0.85}
              onPress={() => navigation.navigate('ProductDetail', { product: p })}>
              <Image source={{ uri: p.image }} style={styles.productImg} />
              <View style={styles.productBody}>
                <View style={styles.pHeaderRow}>
                  <Text style={[styles.pName, { color: theme.textPrimary }]} numberOfLines={1}>
                    {p.name}
                  </Text>
                  <TouchableOpacity onPress={() => toggleWishlist(p)}>
                    <Icon 
                      name={isInWishlist(p.id) ? "heart" : "heart-outline"} 
                      size={18} 
                      color={isInWishlist(p.id) ? "#E53935" : theme.textTertiary} 
                    />
                  </TouchableOpacity>
                </View>
                <Text style={[styles.pMeta, { color: theme.textSecondary }]} numberOfLines={1}>
                  ₹{p.price?.toLocaleString('en-IN')} approx · {p.creator}
                </Text>
                <View style={styles.ratingRow}>
                  {renderStars(p.rating)}
                  <Text style={[styles.pReviews, { color: theme.textTertiary }]}> {p.reviews}</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* ── Budget Picks ── */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Budget Picks</Text>
          <TouchableOpacity>
            <Text style={[styles.moreLink, { color: theme.textTertiary }]}>More {'>'}</Text>
          </TouchableOpacity>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.featuredRow}>
          {BUDGET_PICKS.map(p => (
              <TouchableOpacity
                key={p.id}
                style={[styles.productCard, { backgroundColor: theme.card, borderColor: theme.border }]}
              activeOpacity={0.85}
              onPress={() => navigation.navigate('ProductDetail', { product: p })}>
              <Image source={{ uri: p.image }} style={styles.productImg} />
              <View style={styles.productBody}>
                <View style={styles.pHeaderRow}>
                  <Text style={[styles.pName, { color: theme.textPrimary }]} numberOfLines={1}>
                    {p.name}
                  </Text>
                  <TouchableOpacity onPress={() => toggleWishlist(p)}>
                    <Icon 
                      name={isInWishlist(p.id) ? "heart" : "heart-outline"} 
                      size={18} 
                      color={isInWishlist(p.id) ? "#E53935" : theme.textTertiary} 
                    />
                  </TouchableOpacity>
                </View>
                <Text style={[styles.pMeta, { color: theme.textSecondary }]} numberOfLines={1}>
                  ₹{p.price?.toLocaleString('en-IN')} approx · {p.creator}
                </Text>
                <View style={styles.ratingRow}>
                  {renderStars(p.rating)}
                  <Text style={[styles.pReviews, { color: theme.textTertiary }]}> {p.reviews}</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* ── Top Creators ── */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Top Creators</Text>
          <TouchableOpacity>
            <Text style={[styles.moreLink, { color: theme.textTertiary }]}>More {'>'}</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.creatorsRow}>
          {TOP_CREATORS.map(c => (
            <TouchableOpacity key={c.id} style={styles.creatorCard}>
              <View style={styles.creatorAvatarBorder}>
                <Image
                  source={{ uri: c.avatar }}
                  style={styles.creatorAvatar}
                />
              </View>
              <Text style={[styles.creatorName, { color: theme.textPrimary }]} numberOfLines={1}>
                {c.name}
              </Text>
              <Text style={[styles.creatorHandle, { color: theme.textSecondary }]} numberOfLines={1}>
                {c.handle}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* ── Freebies ── */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Freebies</Text>
          <TouchableOpacity>
            <Text style={[styles.moreLink, { color: theme.textTertiary }]}>More {'>'}</Text>
          </TouchableOpacity>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.featuredRow}>
          {FREEBIES.map(p => (
              <TouchableOpacity
                key={p.id}
                style={[styles.productCard, { backgroundColor: theme.card, borderColor: theme.border }]}
              activeOpacity={0.85}
              onPress={() => navigation.navigate('ProductDetail', { product: p })}>
              <Image source={{ uri: p.image }} style={styles.productImg} />
              <View style={styles.productBody}>
                <Text style={styles.pName} numberOfLines={1}>
                  {p.name}
                </Text>
                <Text style={styles.pMeta} numberOfLines={1}>
                  Free · {p.creator}
                </Text>
                <View style={styles.ratingRow}>
                  {renderStars(p.rating)}
                  <Text style={styles.pReviews}> {p.reviews}</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* ── Recently Updated ── */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Recently Updated</Text>
          <TouchableOpacity>
            <Text style={[styles.moreLink, { color: theme.textTertiary }]}>More {'>'}</Text>
          </TouchableOpacity>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.featuredRow}>
          {RECENTLY_UPDATED.map(p => (
              <TouchableOpacity
                key={p.id}
                style={[styles.productCard, { backgroundColor: theme.card, borderColor: theme.border }]}
              activeOpacity={0.85}
              onPress={() => navigation.navigate('ProductDetail', { product: p })}>
              <Image source={{ uri: p.image }} style={styles.productImg} />
              <View style={styles.productBody}>
                <View style={styles.pHeaderRow}>
                  <Text style={[styles.pName, { color: theme.textPrimary }]} numberOfLines={1}>
                    {p.name}
                  </Text>
                  <TouchableOpacity onPress={() => toggleWishlist(p)}>
                    <Icon 
                      name={isInWishlist(p.id) ? "heart" : "heart-outline"} 
                      size={18} 
                      color={isInWishlist(p.id) ? "#E53935" : theme.textTertiary} 
                    />
                  </TouchableOpacity>
                </View>
                <Text style={[styles.pMeta, { color: theme.textSecondary }]} numberOfLines={1}>
                  ₹{p.price?.toLocaleString('en-IN')} approx · {p.creator}
                </Text>
                <View style={styles.ratingRow}>
                  {renderStars(p.rating)}
                  <Text style={[styles.pReviews, { color: theme.textTertiary }]}> {p.reviews}</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* ── Rising Creators ── */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Rising Creators</Text>
          <TouchableOpacity>
            <Text style={[styles.moreLink, { color: theme.textTertiary }]}>More {'>'}</Text>
          </TouchableOpacity>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.creatorsRow}>
          {RISING_CREATORS.map(c => (
            <TouchableOpacity key={c.id} style={styles.creatorCard}>
              <View style={[styles.creatorAvatarBorder, { borderColor: '#4CAF50' }]}>
                <Image
                  source={{ uri: c.avatar }}
                  style={styles.creatorAvatar}
                />
              </View>
              <Text style={[styles.creatorName, { color: theme.textPrimary }]} numberOfLines={1}>
                {c.name}
              </Text>
              <Text style={[styles.creatorHandle, { color: theme.textSecondary }]} numberOfLines={1}>
                {c.handle}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { paddingBottom: 20 },

  // Header
  header: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 5 },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  userSection: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'transparent',
    marginRight: 10,
  },
  welcomeTitle: { fontSize: 16, fontWeight: '700', color: '#000' },
  bellBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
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

  // Search
  searchSection: {
    height: 48,
    backgroundColor: '#F5F6FA', // Default for light, overridden in render
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
  },
  searchIcon: { marginRight: 8 },
  searchInput: { flex: 1, fontSize: 15, color: '#000', padding: 0 },

  // Categories
  catRow: { paddingHorizontal: 20, paddingVertical: 18 },
  catItem: { alignItems: 'center', marginRight: 18 },
  catIconBox: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  catName: { fontSize: 11, color: '#555', fontWeight: '600' }, // Overridden in render usually, but good to have themed

  // Banner
  bannerContainer: {
    marginBottom: 22,
    paddingHorizontal: 20,
  },
  bannerSlide: {
    width: BANNER_WIDTH,
    height: 160,
  },
  bannerImage: {
    width: '100%',
    height: '100%',
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 10,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
  dotActive: { backgroundColor: COLORS.primary },
  dotInactive: { backgroundColor: '#DDD' },

  // Section Header
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 14,
  },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#000' },
  moreLink: { color: '#999', fontSize: 13 },

  // Featured Products
  featuredRow: { paddingHorizontal: 20, marginBottom: 25 },
  productCard: {
    width: 155,
    marginRight: 14,
    backgroundColor: '#FFF', // Default for light, overridden in render
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F0F0F0',
    overflow: 'hidden',
  },
  productImg: { width: '100%', height: 130, resizeMode: 'cover' },
  productBody: { padding: 10 },
  pHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  pName: { flex: 1, fontSize: 13, fontWeight: '700', marginRight: 4 },
  pMeta: { fontSize: 11, marginBottom: 4 },
  ratingRow: { flexDirection: 'row', alignItems: 'center' },
  pReviews: { fontSize: 12, color: '#888', marginLeft: 2 },

  // Top Creators
  creatorsRow: { paddingHorizontal: 20, paddingBottom: 10 },
  creatorCard: {
    alignItems: 'center',
    marginRight: 20,
    width: 100,
  },
  creatorAvatarBorder: {
    width: 76,
    height: 76,
    borderRadius: 38,
    borderWidth: 3,
    borderColor: '#FF9800',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  creatorAvatar: {
    width: 68,
    height: 68,
    borderRadius: 34,
  },
  creatorName: {
    fontSize: 13,
    fontWeight: '700',
    color: '#000',
    textAlign: 'center',
  },
  creatorHandle: {
    fontSize: 10,
    color: '#AAA',
    marginTop: 2,
    textAlign: 'center',
  },
});

export default HomeScreen;
