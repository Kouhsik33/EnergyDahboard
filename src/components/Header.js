import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, StatusBar } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome6';
import { useTheme } from '../utils/theme';
import LinearGradient from 'react-native-linear-gradient';

const Header = ({ title, onThemeToggle, status, lastUpdated }) => {
  const { theme, isDarkMode } = useTheme();

  const getStatusColor = () => {
    switch (status) {
      case 'online': return '#11b37d';
      case 'offline': return '#de4b59';
      default: return '#f59e0b';
    }
  };

  return (
    <>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <LinearGradient
        colors={[theme.glassBg, theme.glassBg]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={[styles.header, { borderColor: theme.glassBorder }]}
      >
        <View style={styles.headerContent}>
          <View style={styles.titleContainer}>
            <Icon name="bolt" size={24} color={theme.accentBlue} />
            <Text style={[styles.title, { color: theme.textPrimary }]}>{title}</Text>
          </View>

          <View style={styles.rightContainer}>
            <View style={styles.statusContainer}>
              <View style={[styles.statusDot, { backgroundColor: getStatusColor() }]} />
              <Text style={[styles.statusText, { color: theme.textSecondary }]}>{status}</Text>
            </View>

            <TouchableOpacity onPress={onThemeToggle} style={[styles.themeToggle, { borderColor: theme.glassBorder }]}>
              <Icon 
                name={isDarkMode ? 'sun' : 'moon'} 
                size={18} 
                color={theme.textPrimary}
                solid 
              />
            </TouchableOpacity>
          </View>
        </View>

        {lastUpdated && (
          <Text style={[styles.lastUpdated, { color: theme.textMuted }]}>
            Last update: {lastUpdated}
          </Text>
        )}
      </LinearGradient>
    </>
  );
};

const styles = StyleSheet.create({
  header: {
    padding: 16,
    borderBottomWidth: 1,
    marginHorizontal: 12,
    marginTop: 12,
    borderRadius: 18,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    marginLeft: 8,
    fontFamily: 'Outfit',
  },
  rightContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.5)',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  themeToggle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lastUpdated: {
    fontSize: 12,
    marginTop: 8,
  },
});

export default Header;