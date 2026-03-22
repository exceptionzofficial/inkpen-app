import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { COLORS } from '../../constants';

const ProductCard = ({ product, onPress, style, horizontal = false }) => {
  if (horizontal) {
    return (
      <TouchableOpacity
        style={[styles.horizontalCard, style]}
        onPress={() => onPress && onPress(product)}
        activeOpacity={0.9}>
        <Image source={{ uri: product.image }} style={styles.horizontalImage} />
        <View style={styles.horizontalInfo}>
          <Text style={styles.productName} numberOfLines={1}>
            {product.name}
          </Text>
          <View style={styles.ratingRow}>
            <Icon name="star" size={12} color="#FFC107" />
            <Text style={styles.ratingNum}>{product.rating}</Text>
            <Text style={styles.reviewText}> (48 sales)</Text>
          </View>
          <Text style={styles.priceValue}>₹{product.price?.toLocaleString('en-IN')}</Text>
        </View>
        <Icon name="chevron-right" size={24} color="#EEE" />
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      style={[styles.card, style]}
      onPress={() => onPress && onPress(product)}
      activeOpacity={0.9}>
      <View style={styles.imageWrapper}>
        <Image source={{ uri: product.image }} style={styles.image} />
      </View>
      <View style={styles.info}>
        <Text style={styles.productName} numberOfLines={1}>
          {product.name}
        </Text>
        <View style={styles.footer}>
          <Text style={styles.priceValue}>₹{product.price?.toLocaleString('en-IN')}</Text>
          <View style={styles.ratingBox}>
            <Icon name="star" size={12} color="#FFC107" />
            <Text style={styles.ratingText}>{product.rating}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width: 140,
    backgroundColor: '#FFF',
    borderRadius: 20,
    marginRight: 15,
    borderWidth: 1,
    borderColor: '#F8F9FE',
    overflow: 'hidden',
  },
  imageWrapper: {
    width: '100%',
    height: 120,
    backgroundColor: '#F8F9FE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: '80%',
    height: '80%',
    resizeMode: 'contain',
  },
  info: {
    padding: 12,
  },
  productName: {
    color: '#000',
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 8,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priceValue: {
    color: COLORS.primary,
    fontSize: 15,
    fontWeight: '800',
  },
  ratingBox: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#000',
    marginLeft: 4,
  },

  // Horizontal Card
  horizontalCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    padding: 15,
    borderRadius: 20,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#F8F9FE',
  },
  horizontalImage: {
    width: 65,
    height: 65,
    borderRadius: 15,
    backgroundColor: '#F8F9FE',
  },
  horizontalInfo: {
    flex: 1,
    marginLeft: 15,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4,
  },
  ratingNum: {
    fontSize: 12,
    color: '#000',
    fontWeight: '700',
    marginLeft: 4,
  },
  reviewText: {
    color: '#AAA',
    fontSize: 11,
  },
});

export default ProductCard;
