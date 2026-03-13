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
import ControlCard from '../components/ControlCard';
import { fetchSensorData } from '../services/api';

const ControlsScreen = () => {
  const { theme, toggleTheme } = useTheme();
  const [refreshing, setRefreshing] = useState(false);
  const [status, setStatus] = useState('loading');
  const [lastUpdated, setLastUpdated] = useState('--');

  const loadData = async () => {
    try {
      setStatus('loading');
      const sensorData = await fetchSensorData();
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
        title="Device Controls" 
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
        <ControlCard relayNum={1} name="Light 1" type="light" />
        <ControlCard relayNum={2} name="Light 2" type="light" />
        <ControlCard relayNum={3} name="Fan" type="fan" />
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

export default ControlsScreen;