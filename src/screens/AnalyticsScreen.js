import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  RefreshControl,
  SafeAreaView,
} from 'react-native';
import { useTheme } from '../utils/theme';
import Header from '../components/Header';
import ChartCard from '../components/ChartCard';
import { fetchSensorData } from '../services/api';

const AnalyticsScreen = () => {
  const { theme, toggleTheme } = useTheme();
  const [refreshing, setRefreshing] = useState(false);
  const [status, setStatus] = useState('loading');
  const [lastUpdated, setLastUpdated] = useState('--');
  
  const [chartData, setChartData] = useState({
    labels: [],
    current: [],
    temperature: [],
    humidity: [],
    voltage: [],
    energy: [],
    occupancy: [],
  });

  const loadData = async () => {
    try {
      setStatus('loading');
      const sensorData = await fetchSensorData();
      
      setChartData(prev => {
        const newLabels = [...prev.labels, sensorData.time].slice(-12);
        const newCurrent = [...prev.current, sensorData.current].slice(-12);
        const newTemperature = [...prev.temperature, sensorData.temperature].slice(-12);
        const newHumidity = [...prev.humidity, sensorData.humidity].slice(-12);
        const newVoltage = [...prev.voltage, sensorData.voltage].slice(-12);
        const newEnergy = [...prev.energy, sensorData.energy].slice(-12);
        const newOccupancy = [...prev.occupancy, sensorData.occupancy].slice(-12);

        return {
          labels: newLabels,
          current: newCurrent,
          temperature: newTemperature,
          humidity: newHumidity,
          voltage: newVoltage,
          energy: newEnergy,
          occupancy: newOccupancy,
        };
      });

      setStatus('online');
      setLastUpdated(sensorData.time);
    } catch (error) {
      setStatus('offline');
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg1 }]}>
      <Header 
        title="Analytics" 
        onThemeToggle={toggleTheme}
        status={status}
        lastUpdated={lastUpdated}
      />
      
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <ChartCard
          title="Current"
          icon="bolt"
          data={chartData.current}
          labels={chartData.labels}
          color={theme.accentAmber}
          unit="A"
        />

        <ChartCard
          title="Temperature"
          icon="temperature-half"
          data={chartData.temperature}
          labels={chartData.labels}
          color={theme.accentRed}
          unit="°C"
        />

        <ChartCard
          title="Humidity"
          icon="droplet"
          data={chartData.humidity}
          labels={chartData.labels}
          color={theme.accentCyan}
          unit="%"
        />

        <ChartCard
          title="Voltage"
          icon="plug"
          data={chartData.voltage}
          labels={chartData.labels}
          color={theme.accentPurple}
          unit="V"
        />

        <ChartCard
          title="Energy"
          icon="lightbulb"
          data={chartData.energy}
          labels={chartData.labels}
          color={theme.accentGreen}
          unit="kWh"
        />

        <ChartCard
          title="Human Presence"
          icon="user"
          data={chartData.occupancy}
          labels={chartData.labels}
          color="#7c3aed"
          unit=""
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 12,
  },
});

export default AnalyticsScreen;