import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
  SafeAreaView,
} from 'react-native';
import { useTheme } from '../utils/theme';
import Header from '../components/Header';
import MetricCard from '../components/MetricCard';
import { fetchSensorData } from '../services/api';

const HomeScreen = () => {
  const { theme, toggleTheme } = useTheme();
  const [refreshing, setRefreshing] = useState(false);
  const [data, setData] = useState({
    date: '--',
    time: '--',
    voltage: 0,
    current: 0,
    temperature: 0,
    humidity: 0,
    energy: 0,
    occupancy: 0,
  });
  const [status, setStatus] = useState('loading');
  const [lastUpdated, setLastUpdated] = useState('--');

  const loadData = async () => {
    try {
      setStatus('loading');
      const sensorData = await fetchSensorData();
      setData(sensorData);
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

  const getOccupancyText = () => {
    return data.occupancy === 1 ? 'Present' : 'Absent';
  };

  const getOccupancyColor = () => {
    return data.occupancy === 1 ? theme.accentGreen : theme.accentRed;
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg1 }]}>
      <Header 
        title="System Overview" 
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
        <View style={styles.metricsGrid}>
          <MetricCard
            icon="calendar"
            label="Date"
            value={data.date}
            unit=""
            iconColor="pink"
          />
          
          <MetricCard
            icon="clock"
            label="Time"
            value={data.time}
            unit=""
            iconColor="blue"
          />
          
          <MetricCard
            icon="plug"
            label="Voltage"
            value={data.voltage.toFixed(1)}
            unit="V"
            iconColor="purple"
          />
          
          <MetricCard
            icon="bolt"
            label="Current"
            value={data.current.toFixed(2)}
            unit="A"
            iconColor="amber"
          />
          
          <MetricCard
            icon="temperature-half"
            label="Temperature"
            value={data.temperature.toFixed(1)}
            unit="°C"
            iconColor="red"
          />
          
          <MetricCard
            icon="droplet"
            label="Humidity"
            value={data.humidity.toFixed(1)}
            unit="%"
            iconColor="cyan"
          />
          
          <MetricCard
            icon="lightbulb"
            label="Energy"
            value={data.energy.toFixed(3)}
            unit="kWh"
            iconColor="green"
          />
          
          <MetricCard
            icon="user"
            label="Human Presence"
            value={getOccupancyText()}
            unit=""
            iconColor="purple"
          />
        </View>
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
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
});

export default HomeScreen;