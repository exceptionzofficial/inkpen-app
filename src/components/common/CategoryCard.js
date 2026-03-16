import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { COLORS } from '../../constants';

const CategoryCard = ({ category, onPress, style, compact = false }) => {
  // Map category IDs to Figma colors/icons if not provided in mockData
  const getTheme = (id) => {
    switch(id) {
      case 'cat_1': return { color: '#E3F2FD', icon: 'cellphone', iconColor: '#2196F3' };
      case 'cat_2': return { color: '#FCE4EC', icon: 'web', iconColor: '#FF4081' };
      case 'cat_3': return { color: '#F3E5F5', icon: 'palette', iconColor: '#7C4DFF' };
      case 'cat_4': return { color: '#FFEBEE', icon: 'brush', iconColor: '#FF5252' };
      case 'cat_5': return { color: '#FFF3E0', icon: 'robot', iconColor: '#FFAB40' };
      default: return { color: '#F5F6FA', icon: 'apps', iconColor: '#888' };
    }
  };

  const theme = getTheme(category.id);

  if (compact) {
    return (
      <TouchableOpacity
        style={[styles.compactCard, style]}
        onPress={() => onPress && onPress(category)}
        activeOpacity={0.8}>
        <View style={[styles.compactIconBox, { backgroundColor: theme.color }]}>
          <Icon name={theme.icon} size={24} color={theme.iconColor} />
        </View>
        <Text style={styles.compactName} numberOfLines={1}>
          {category.name}
        </Text>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      style={[styles.card, style]}
      onPress={() => onPress && onPress(category)}
      activeOpacity={0.85}>
      <View style={[styles.iconBox, { backgroundColor: theme.color }]}>
        <Icon name={theme.icon} size={30} color={theme.iconColor} />
      </View>
      <Text style={styles.name}>{category.name}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  compactCard: {
    alignItems: 'center',
    marginRight: 22,
  },
  compactIconBox: {
    width: 55,
    height: 50,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  compactName: {
    color: '#555',
    fontSize: 12,
    textAlign: 'center',
    fontWeight: '500',
  },

  card: {
    width: '18%',
    alignItems: 'center',
    marginBottom: 15,
  },
  iconBox: {
    width: 60,
    height: 55,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  name: {
    fontSize: 11,
    color: '#555',
    fontWeight: '600',
    textAlign: 'center',
  }
});

export default CategoryCard;
