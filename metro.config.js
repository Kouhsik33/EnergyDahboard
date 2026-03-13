const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');
// Simple cross-platform blockList regex (Windows + POSIX path separators)
const blockList = /node_modules[\\/]+@react-native[\\/]+gradle-plugin[\\/]+build[\\/].*|\/__tests__\/.*/;

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */
const config = {
  resolver: {
    blockList,
  },
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);
