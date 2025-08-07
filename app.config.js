export default ({ config }) => {
  return {
    ...config,
    plugins: [
      ...(config.plugins || []),
      "react-native-google-mobile-ads"
    ],
    ...(process.env.EXPO_ROUTER_APP_ROOT
      ? {}
      : {
          android: {
            package: "com.rork.vpnapp", // keep this
          },
          ios: {
            bundleIdentifier: "com.yourapp.bundleid", // keep this if exists
          },
        }),
  };
};
