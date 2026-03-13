import database from '@react-native-firebase/database';

const firebaseConfig = {
  apiKey: "AIzaSyDBT67-ce4dL6gvizRAoC0gScS2zzz0_LE",
  authDomain: "hvac-705df.firebaseapp.com",
  databaseURL: "https://hvac-705df-default-rtdb.firebaseio.com",
  projectId: "hvac-705df",
  storageBucket: "hvac-705df.firebasestorage.app",
  messagingSenderId: "720667211560",
  appId: "1:720667211560:web:fc75cab006b707294c821d",
  measurementId: "G-K2ML126CQ4"
};

export const initializeFirebase = async () => {
  // Firebase is initialized automatically in React Native Firebase
  console.log('Firebase initialized');
};

export const controlLoad = (relayNum, command) => {
  return database()
    .ref(`relays/relay${relayNum}`)
    .update({
      command,
      status: 'processing',
      lastUpdated: database.ServerValue.TIMESTAMP
    });
};

export const resetRelay = (relayNum) => {
  return database()
    .ref(`relays/relay${relayNum}`)
    .update({
      command: 'reset',
      status: 'processing',
      lastUpdated: database.ServerValue.TIMESTAMP
    });
};

export const subscribeToRelayStatus = (relayNum, callback) => {
  return database()
    .ref(`relays/relay${relayNum}`)
    .on('value', (snapshot) => {
      callback(snapshot.val());
    });
};