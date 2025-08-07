# 🚀 Production Deployment Guide for SecureVPN Pro

This guide will help you prepare your VPN app for production deployment on Google Play Store and Apple App Store.

## 📋 Pre-Deployment Checklist

### 1. 🔧 App Configuration Updates

#### Update app.json for Production:
```json
{
  "expo": {
    "name": "SecureVPN Pro",
    "slug": "securevpn-pro",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/images/icon.png",
    "scheme": "securevpn",
    "userInterfaceStyle": "automatic",
    "newArchEnabled": true,
    "privacy": "public",
    "platforms": ["ios", "android"],
    "splash": {
      "image": "./assets/images/splash-icon.png",
      "resizeMode": "contain",
      "backgroundColor": "#1a1a2e"
    },
    "ios": {
      "supportsTablet": true,
      "bundleIdentifier": "com.securevpn.pro",
      "buildNumber": "1",
      "infoPlist": {
        "NSLocationWhenInUseUsageDescription": "This app uses location to show your current IP location and optimize server selection.",
        "NSNetworkExtensionUsageDescription": "This app uses VPN to secure your internet connection."
      }
    },
    "android": {
      "adaptiveIcon": {
        "foregroundImage": "./assets/images/adaptive-icon.png",
        "backgroundColor": "#1a1a2e"
      },
      "package": "com.securevpn.pro",
      "versionCode": 1,
      "permissions": [
        "INTERNET",
        "ACCESS_NETWORK_STATE",
        "ACCESS_FINE_LOCATION",
        "ACCESS_COARSE_LOCATION",
        "BIND_VPN_SERVICE"
      ]
    },
    "plugins": [
      "expo-router",
      ["react-native-iap", {
        "clearTransactionIOS": false,
        "purchaseErrorCodeIOS": false
      }],
      ["react-native-google-mobile-ads", {
        "androidAppId": "ca-app-pub-XXXXXXXXXXXXXXXX~XXXXXXXXXX",
        "iosAppId": "ca-app-pub-XXXXXXXXXXXXXXXX~XXXXXXXXXX"
      }],
      ["@react-native-firebase/app"],
      ["@react-native-firebase/crashlytics"],
      ["@react-native-firebase/analytics"]
    ],
    "extra": {
      "eas": {
        "projectId": "your-project-id-here"
      }
    }
  }
}
```

### 2. 📦 Required Package Installations

For production build, you'll need to install these packages:

```bash
# Core monetization packages
npm install react-native-iap
npm install react-native-google-mobile-ads

# Firebase for analytics and crashlytics
npm install @react-native-firebase/app
npm install @react-native-firebase/analytics
npm install @react-native-firebase/crashlytics

# Additional production packages
npm install react-native-device-info
npm install @react-native-async-storage/async-storage
```

### 3. 🔑 Configuration Updates

#### Update constants/config.ts:
Replace placeholder values with your actual production IDs:

```typescript
// AdMob Configuration - Replace with your actual IDs
ADMOB: {
  appId: Platform.select({
    ios: 'ca-app-pub-YOUR_PUBLISHER_ID~YOUR_IOS_APP_ID',
    android: 'ca-app-pub-YOUR_PUBLISHER_ID~YOUR_ANDROID_APP_ID'
  }),
  rewardedAdUnitId: Platform.select({
    ios: 'ca-app-pub-YOUR_PUBLISHER_ID/YOUR_IOS_REWARDED_ID',
    android: 'ca-app-pub-YOUR_PUBLISHER_ID/YOUR_ANDROID_REWARDED_ID'
  })
}

// In-App Purchase SKUs - Replace with your actual SKUs
IAP: {
  skus: {
    monthly: Platform.select({
      ios: 'com.securevpn.pro.monthly',
      android: 'monthly_premium_subscription'
    }),
    yearly: Platform.select({
      ios: 'com.securevpn.pro.yearly',
      android: 'yearly_premium_subscription'
    })
  }
}
```

## 🏪 Google Play Store Setup

### 1. Create Google Play Console Account
- Go to [Google Play Console](https://play.google.com/console)
- Pay the $25 one-time registration fee
- Complete developer profile

### 2. Create New App
- Click "Create app"
- Choose "App" and provide app details:
  - App name: "SecureVPN Pro"
  - Default language: English (US)
  - App or game: App
  - Free or paid: Free (with in-app purchases)

### 3. Set Up In-App Products
1. Go to "Monetize" → "Products" → "In-app products"
2. Create two subscription products:

**Monthly Subscription:**
- Product ID: `monthly_premium_subscription`
- Name: "Monthly Premium"
- Description: "Monthly premium subscription with unlimited VPN access"
- Price: $9.99/month

**Yearly Subscription:**
- Product ID: `yearly_premium_subscription`
- Name: "Yearly Premium"
- Description: "Yearly premium subscription with unlimited VPN access (Save 50%)"
- Price: $59.99/year

### 4. AdMob Integration
1. Create [AdMob account](https://admob.google.com/)
2. Create new app in AdMob
3. Create ad units:
   - Rewarded ad unit
   - Interstitial ad unit
4. Update your config with real AdMob IDs

### 5. App Content & Privacy
- Complete content rating questionnaire
- Add privacy policy URL: `https://securevpn.pro/privacy-policy`
- Complete data safety section
- Declare VPN functionality and permissions

## 🍎 Apple App Store Setup

### 1. Apple Developer Account
- Enroll in [Apple Developer Program](https://developer.apple.com/programs/) ($99/year)
- Complete enrollment process

### 2. App Store Connect Setup
1. Go to [App Store Connect](https://appstoreconnect.apple.com/)
2. Create new app:
   - Platform: iOS
   - Name: "SecureVPN Pro"
   - Bundle ID: `com.securevpn.pro`
   - SKU: `securevpn-pro-ios`

### 3. Set Up In-App Purchases
1. Go to "Features" → "In-App Purchases"
2. Create two auto-renewable subscriptions:

**Monthly Subscription:**
- Reference Name: "Monthly Premium"
- Product ID: `com.securevpn.pro.monthly`
- Subscription Group: "Premium Subscriptions"
- Price: $9.99/month

**Yearly Subscription:**
- Reference Name: "Yearly Premium"
- Product ID: `com.securevpn.pro.yearly`
- Subscription Group: "Premium Subscriptions"
- Price: $59.99/year

### 4. App Information
- App category: Utilities
- Content rights: No, it does not contain, show, or access third-party content
- Age rating: 4+ (or appropriate rating)
- Privacy policy URL: `https://securevpn.pro/privacy-policy`

## 🔨 Building for Production

### 1. Install EAS CLI
```bash
npm install -g @expo/eas-cli
```

### 2. Configure EAS Build
Create `eas.json`:
```json
{
  "cli": {
    "version": ">= 3.0.0"
  },
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal"
    },
    "preview": {
      "distribution": "internal",
      "android": {
        "buildType": "apk"
      }
    },
    "production": {
      "android": {
        "buildType": "aab"
      }
    }
  },
  "submit": {
    "production": {}
  }
}
```

### 3. Build Commands
```bash
# Build for Android (AAB for Play Store)
eas build --platform android --profile production

# Build for iOS (for App Store)
eas build --platform ios --profile production
```

## 🔐 Security & Compliance

### 1. Privacy Policy Requirements
Your privacy policy must include:
- Data collection practices
- VPN functionality explanation
- No-logs policy statement
- Third-party services (AdMob, analytics)
- User rights and contact information

### 2. VPN-Specific Compliance
- Clearly state "No Logs Policy"
- Explain VPN functionality and benefits
- Ensure server configurations are secure
- Implement proper encryption protocols

### 3. Store Compliance
- Follow Google Play Developer Policy
- Follow Apple App Store Review Guidelines
- Ensure app doesn't violate any regional restrictions

## 📊 Analytics & Monitoring

### 1. Firebase Setup
1. Create Firebase project
2. Add Android and iOS apps
3. Download configuration files:
   - `google-services.json` (Android)
   - `GoogleService-Info.plist` (iOS)
4. Place files in appropriate directories

### 2. Crashlytics Integration
- Automatic crash reporting
- Custom error logging
- Performance monitoring

## 🚀 Deployment Process

### 1. Pre-Launch Testing
- Test in-app purchases in sandbox
- Test ads with test IDs
- Verify VPN functionality
- Test on multiple devices

### 2. Store Submission
```bash
# Submit to Google Play Store
eas submit --platform android

# Submit to Apple App Store
eas submit --platform ios
```

### 3. Post-Launch Monitoring
- Monitor crash reports
- Track user acquisition
- Monitor subscription metrics
- Gather user feedback

## 🔄 Update Process

### 1. Version Updates
1. Update version in `app.json`
2. Update `versionCode` (Android) and `buildNumber` (iOS)
3. Build new version
4. Submit to stores

### 2. Emergency Updates
- Use EAS Update for JavaScript-only changes
- For native changes, submit new build

## 📞 Support & Maintenance

### 1. User Support
- Set up support email: `support@securevpn.pro`
- Create FAQ section
- Monitor app store reviews

### 2. Regular Maintenance
- Update dependencies
- Monitor security vulnerabilities
- Update server configurations
- Refresh ad units and SKUs

## 🎯 Success Metrics

Track these key metrics:
- Daily/Monthly Active Users
- Subscription conversion rate
- Ad revenue per user
- App store ratings
- Crash-free sessions
- VPN connection success rate

---

## 📝 Final Checklist Before Submission

- [ ] All placeholder IDs replaced with production values
- [ ] Privacy policy published and accessible
- [ ] Terms of service published and accessible
- [ ] In-app purchases configured in both stores
- [ ] AdMob ads configured and tested
- [ ] App icons and screenshots prepared
- [ ] Store listings completed
- [ ] Age ratings obtained
- [ ] Testing completed on multiple devices
- [ ] Crash reporting configured
- [ ] Analytics configured
- [ ] Support email configured

---

**Need Help?** Contact the development team or refer to the official documentation for each service.