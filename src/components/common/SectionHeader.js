import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { COLORS, SIZES } from '../../constants';

const SectionHeader = ({ title, subtitle, onViewAll, icon, iconColor }) => {
  return (
    <View style={styles.container}>
      <View style={styles.left}>
        {icon && (
          <Icon
            name={icon}
            size={22}
            color={iconColor || COLORS.primary}
            style={styles.icon}
          />
        )}
        <View>
          <Text style={styles.title}>{title}</Text>
          {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
        </View>
      </View>
      {onViewAll && (
        <TouchableOpacity style={styles.viewAll} onPress={onViewAll}>
          <Text style={styles.viewAllText}>View All</Text>
          <Icon name="chevron-right" size={16} color={COLORS.primary} />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SIZES.base,
    marginTop: SIZES.xl,
    marginBottom: SIZES.md,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  icon: {
    marginRight: SIZES.sm,
  },
  title: {
    color: COLORS.textPrimary,
    fontSize: SIZES.h4,
    fontWeight: '700',
  },
  subtitle: {
    color: COLORS.textSecondary,
    fontSize: SIZES.caption,
    marginTop: 2,
  },
  viewAll: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewAllText: {
    color: COLORS.primary,
    fontSize: SIZES.caption,
    fontWeight: '600',
    marginRight: 2,
  },
});

export default SectionHeader;
