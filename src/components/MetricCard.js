import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome6';
import { useTheme } from '../utils/theme';

const MetricCard = ({ icon, label, value, unit, iconColor, iconBg }) => {
  const { theme } = useTheme();

  const getIconBackground = () => {
    switch (iconColor) {
      case 'blue': return styles.iconBlue;
      case 'green': return styles.iconGreen;
      case 'amber': return styles.iconAmber;
      case 'red': return styles.iconRed;
      case 'purple': return styles.iconPurple;
      case 'cyan': return styles.iconCyan;
      case 'pink': return styles.iconPink;
      default: return styles.iconDefault;
    }
  };

  return (
    <View style={[styles.card, { backgroundColor: theme.glassBg, borderColor: theme.glassBorder }]}>
      <View style={styles.cardHeader}>
        <View style={[styles.iconContainer, getIconBackground()]}>
          <Icon name={icon} size={20} color={theme[`accent${iconColor.charAt(0).toUpperCase() + iconColor.slice(1)}`]} />
        </View>
        <Text style={[styles.label, { color: theme.textMuted }]}>{label}</Text>
      </View>
      <View style={styles.valueContainer}>
        <Text style={[styles.value, { color: theme.textPrimary }]}>{value}</Text>
        {unit && <Text style={[styles.unit, { color: theme.textSecondary }]}>{unit}</Text>}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    marginBottom: 8,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.5)',
  },
  label: {
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 1.1,
  },
  valueContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  value: {
    fontSize: 24,
    fontWeight: '800',
  },
  unit: {
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 4,
  },
  iconBlue: { backgroundColor: 'rgba(58, 123, 255, 0.2)' },
  iconGreen: { backgroundColor: 'rgba(13, 165, 111, 0.2)' },
  iconAmber: { backgroundColor: 'rgba(245, 158, 11, 0.22)' },
  iconRed: { backgroundColor: 'rgba(222, 75, 89, 0.2)' },
  iconPurple: { backgroundColor: 'rgba(123, 77, 255, 0.21)' },
  iconCyan: { backgroundColor: 'rgba(6, 165, 199, 0.2)' },
  iconPink: { backgroundColor: 'rgba(230, 73, 180, 0.2)' },
  iconDefault: { backgroundColor: 'rgba(160, 92, 255, 0.22)' },
});

export default MetricCard;