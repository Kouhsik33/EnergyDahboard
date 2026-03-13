import React, { useEffect, useState, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome6';
import LinearGradient from 'react-native-linear-gradient';
import { useTheme } from '../utils/theme';
import { controlLoad, resetRelay, subscribeToRelayStatus } from '../services/firebase';

const ControlCard = ({ relayNum, name, type }) => {
  const { theme } = useTheme();
  const [isOn, setIsOn] = useState(false);
  const [status, setStatus] = useState('Offline');
  const spinValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const unsubscribe = subscribeToRelayStatus(relayNum, (data) => {
      if (data && data.command) {
        setIsOn(data.command === 'on');
        setStatus(data.command === 'on' ? (type === 'fan' ? 'Running' : 'Active') : 'Offline');
      }
    });
    return () => unsubscribe();
  }, [relayNum]);

  useEffect(() => {
    let animation;
    if (type === 'fan' && isOn) {
      animation = Animated.loop(
        Animated.timing(spinValue, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        })
      );
      animation.start();
    } else {
      spinValue.setValue(0);
    }
    return () => animation?.stop();
  }, [isOn, type]);

  const spin = spinValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const handleOn = () => {
    controlLoad(relayNum, 'on');
  };

  const handleOff = () => {
    controlLoad(relayNum, 'off');
  };

  const handleReset = () => {
    resetRelay(relayNum);
  };

  return (
    <View style={[
      styles.card,
      { 
        backgroundColor: theme.glassBg, 
        borderColor: isOn ? (type === 'fan' ? theme.accentBlue : theme.accentGreen) : theme.glassBorder,
        shadowColor: isOn ? (type === 'fan' ? theme.accentBlue : theme.accentGreen) : '#000',
        shadowOpacity: isOn ? 0.2 : 0.1,
        shadowRadius: isOn ? 10 : 5,
        elevation: isOn ? 8 : 3,
      }
    ]}>
      {isOn && type === 'light' && (
        <View style={styles.lightRays}>
          {[...Array(8)].map((_, i) => (
            <View 
              key={i} 
              style={[
                styles.ray, 
                { 
                  transform: [{ rotate: `${i * 45}deg` }],
                  backgroundColor: theme.accentGreen,
                  opacity: 0.3
                }
              ]} 
            />
          ))}
        </View>
      )}
      
      {isOn && type === 'fan' && (
        <View style={styles.windLines}>
          <View style={[styles.windLine1, { backgroundColor: theme.accentBlue }]} />
          <View style={[styles.windLine2, { backgroundColor: theme.accentBlue }]} />
          <View style={[styles.windLine3, { backgroundColor: theme.accentBlue }]} />
        </View>
      )}

      <View style={[styles.iconContainer, type === 'fan' && styles.fanIcon, isOn && styles.iconActive]}>
        <Animated.View style={{ transform: [{ rotate: type === 'fan' ? spin : '0deg' }] }}>
          <Icon 
            name={type === 'fan' ? 'fan' : 'lightbulb'} 
            size={40} 
            color={isOn ? (type === 'fan' ? theme.accentBlue : '#f5c518') : theme.textSecondary}
            solid={type === 'light' && isOn}
          />
        </Animated.View>
      </View>

      <Text style={[styles.deviceName, { color: theme.textPrimary }]}>{name}</Text>
      
      <View style={[
        styles.statusBadge, 
        isOn && (type === 'fan' ? styles.fanOn : styles.lightOn),
        { backgroundColor: isOn ? (type === 'fan' ? 'rgba(58,123,255,0.15)' : 'rgba(16,185,129,0.15)') : 'rgba(120,130,155,0.12)' }
      ]}>
        <Text style={[styles.statusText, { color: isOn ? (type === 'fan' ? theme.accentBlue : theme.accentGreen) : theme.textMuted }]}>
          {status}
        </Text>
      </View>

      <View style={styles.buttonGroup}>
        <TouchableOpacity
          style={[styles.button, styles.onButton, isOn && styles.activeButton]}
          onPress={handleOn}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={isOn ? ['#1ec98b', '#0da56f'] : ['transparent', 'transparent']}
            style={styles.gradient}
          >
            <Text style={[styles.buttonText, isOn && styles.activeButtonText]}>ON</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.offButton, !isOn && styles.activeButton]}
          onPress={handleOff}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={!isOn ? ['#f06b78', '#de4b59'] : ['transparent', 'transparent']}
            style={styles.gradient}
          >
            <Text style={[styles.buttonText, !isOn && styles.activeButtonText]}>OFF</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={[styles.resetButton]}
        onPress={handleReset}
        activeOpacity={0.8}
      >
        <LinearGradient
          colors={['#5b95ff', '#3a7bff']}
          style={styles.gradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
        >
          <Text style={[styles.resetText, { color: '#fff' }]}>Reset</Text>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    alignItems: 'center',
    marginBottom: 12,
    overflow: 'hidden',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  iconContainer: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: 'rgba(255,255,255,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.8)',
  },
  iconActive: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  fanIcon: {
    backgroundColor: 'rgba(58,123,255,0.1)',
  },
  deviceName: {
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 8,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 20,
    marginBottom: 14,
  },
  lightOn: {
    backgroundColor: 'rgba(16,185,129,0.15)',
  },
  fanOn: {
    backgroundColor: 'rgba(58,123,255,0.15)',
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  buttonGroup: {
    flexDirection: 'row',
    width: '100%',
    marginBottom: 8,
  },
  button: {
    flex: 1,
    marginHorizontal: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.7)',
    overflow: 'hidden',
  },
  onButton: {
    borderColor: 'rgba(13,165,111,0.3)',
  },
  offButton: {
    borderColor: 'rgba(222,75,89,0.3)',
  },
  activeButton: {
    borderWidth: 0,
  },
  buttonText: {
    textAlign: 'center',
    paddingVertical: 10,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.55,
    textTransform: 'uppercase',
    color: '#30405d',
  },
  activeButtonText: {
    color: '#fff',
  },
  gradient: {
    flex: 1,
  },
  resetButton: {
    width: '100%',
    borderRadius: 12,
    overflow: 'hidden',
    marginTop: 4,
  },
  resetText: {
    textAlign: 'center',
    paddingVertical: 8,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.55,
    textTransform: 'uppercase',
  },
  lightRays: {
    position: 'absolute',
    top: 10,
    left: 0,
    right: 0,
    alignItems: 'center',
    height: 100,
  },
  ray: {
    position: 'absolute',
    width: 2,
    height: 18,
    top: 0,
  },
  windLines: {
    position: 'absolute',
    top: 20,
    right: 20,
  },
  windLine1: {
    width: 22,
    height: 2,
    marginBottom: 6,
    opacity: 0.35,
  },
  windLine2: {
    width: 30,
    height: 2,
    marginLeft: 4,
    marginBottom: 6,
    opacity: 0.35,
  },
  windLine3: {
    width: 18,
    height: 2,
    marginLeft: 8,
    opacity: 0.35,
  },
});

export default ControlCard;