import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import Icon from 'react-native-vector-icons/FontAwesome6';
import { useTheme } from '../utils/theme';

const ChartCard = ({ title, icon, data, labels, color, unit }) => {
  const { theme, isDarkMode } = useTheme();
  const screenWidth = Dimensions.get('window').width - 32;

  const chartConfig = {
    backgroundColor: 'transparent',
    backgroundGradientFrom: 'transparent',
    backgroundGradientTo: 'transparent',
    decimalPlaces: 1,
    color: (opacity = 1) => color.replace('1)', `${opacity})`),
    labelColor: (opacity = 1) => theme.textMuted,
    style: {
      borderRadius: 16,
    },
    propsForDots: {
      r: '4',
      strokeWidth: '2',
      stroke: color,
    },
    propsForBackgroundLines: {
      stroke: isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
    },
  };

  return (
    <View style={[styles.card, { backgroundColor: theme.glassBg, borderColor: theme.glassBorder }]}>
      <View style={styles.header}>
        <Icon name={icon} size={16} color={color} />
        <Text style={[styles.title, { color: theme.textPrimary }]}>{title}</Text>
      </View>
      
      {data.length > 1 ? (
        <LineChart
          data={{
            labels: labels.slice(-6),
            datasets: [{
              data: data.slice(-12),
            }],
          }}
          width={screenWidth - 32}
          height={200}
          chartConfig={chartConfig}
          bezier
          style={styles.chart}
          withDots={false}
          withShadow={false}
          withInnerLines={false}
          withOuterLines={false}
          formatYLabel={(value) => `${value}${unit}`}
        />
      ) : (
        <View style={styles.noDataContainer}>
          <Text style={[styles.noDataText, { color: theme.textMuted }]}>Waiting for data...</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    marginBottom: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(130, 149, 192, 0.22)',
  },
  title: {
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 0.4,
    textTransform: 'uppercase',
    marginLeft: 8,
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
  },
  noDataContainer: {
    height: 200,
    alignItems: 'center',
    justifyContent: 'center',
  },
  noDataText: {
    fontSize: 14,
  },
});

export default ChartCard;