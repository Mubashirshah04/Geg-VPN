module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      'react-native-worklets/plugin', // 👈 for Reanimated fix
      'expo-router/babel',            // 👈 if you're using expo-router
    ],
  };
};
