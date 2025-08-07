# 🔐 Geg Vpn - Production Ready VPN App

A complete React Native VPN application with subscription monetization, rewarded ads, and production-ready features.

## 🚀 Features

### Core VPN Functionality
- ✅ VPN connection management (OpenVPN/WireGuard ready)
- ✅ Server selection with country flags and ping display
- ✅ Real-time IP location detection
- ✅ Connection status monitoring
- ✅ Protocol selection (Auto, IKEv2, OpenVPN UDP/TCP)

### Monetization
- ✅ In-App Purchases (Monthly/Yearly subscriptions)
- ✅ Rewarded video ads (1-hour access)
- ✅ Subscription management and restoration
- ✅ Access control based on subscription/ad status

### Production Features
- ✅ Crash reporting and analytics ready
- ✅ Privacy policy and terms of service
- ✅ No-logs policy implementation
- ✅ Store-ready configuration
- ✅ Professional UI/UX design

## 🛠 Tech Stack

- **Framework:** React Native with Expo
- **Navigation:** Expo Router
- **State Management:** React Context + React Query
- **Styling:** React Native StyleSheet
- **Icons:** Lucide React Native
- **Storage:** AsyncStorage
- **Monetization:** react-native-iap + react-native-google-mobile-ads
- **Analytics:** Firebase Analytics & Crashlytics

## 🏗 Project Structure

```
├── app/                    # Expo Router pages
│   ├── (tabs)/            # Tab navigation
│   │   ├── index.tsx      # Home screen
│   │   ├── servers.tsx    # Server selection
│   │   └── settings.tsx   # Settings screen
│   └── _layout.tsx        # Root layout
├── components/            # Reusable components
│   ├── VPNConnectButton.tsx
│   ├── ServerListItem.tsx
│   ├── LocationInfoCard.tsx
│   ├── ProtocolSelector.tsx
│   ├── SubscriptionCard.tsx
│   └── SubscriptionModal.tsx
├── context/               # React Context providers
│   └── VPNContext.tsx     # Main VPN state management
├── services/              # Business logic
│   ├── vpn.ts            # VPN connection logic
│   ├── subscription.ts   # IAP and ads logic
│   └── ipLocation.ts     # IP geolocation
├── types/                # TypeScript definitions
│   └── vpn.ts
├── constants/            # App constants
│   ├── colors.ts
│   └── config.ts         # Production configuration
├── mocks/                # Mock data
│   ├── servers.ts
│   └── subscriptions.ts
└── assets/               # Images and icons
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Expo CLI
- iOS Simulator / Android Emulator
- Expo Go app (for testing)

### Installation

1. **Clone the repository**
   ```bash
   git clone [your-repo-url]
   cd securevpn-pro
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm start
   ```

4. **Run on device/simulator**
   - Scan QR code with Expo Go app
   - Press 'i' for iOS simulator
   - Press 'a' for Android emulator

## 🔧 Production Setup

### 1. Configuration Updates

Update `constants/config.ts` with your production values:

```typescript
// Replace with your actual AdMob IDs
ADMOB: {
  appId: 'ca-app-pub-1163652675041253~9687762021',
  rewardedAdUnitId: 'ca-app-pub-1163652675041253/7160852795'
}

```

### 2. Required Packages for Production

```bash
# Install production dependencies
npm install react-native-iap
npm install react-native-google-mobile-ads
npm install @react-native-firebase/app
npm install @react-native-firebase/analytics
npm install @react-native-firebase/crashlytics
```

### 3. App Configuration

Update `app.json` with your production settings:
- Bundle identifier: `com.GegVpn`
- App name: "Geg VPN"
- Version and build numbers
- Permissions and privacy descriptions

### 4. Store Setup

#### Google Play Store
1. Create developer account ($25 fee)
2. Set up in-app products
3. Configure AdMob integration
4. Complete store listing

#### Apple App Store
1. Enroll in Apple Developer Program ($99/year)
2. Create app in App Store Connect
3. Set up in-app purchases
4. Submit for review

## 💰 Monetization Setup

### In-App Purchases
- **Monthly Plan:** $9.99/month
- **Yearly Plan:** $59.99/year (50% savings)
- Automatic subscription renewal
- Purchase restoration support

### Rewarded Ads
- 1-hour VPN access per ad viewed
- AdMob integration
- Fallback for non-subscribers

### Revenue Optimization
- Freemium model with ad-supported access
- Premium subscriptions for unlimited use
- Strategic ad placement for maximum revenue

## 🔒 Privacy & Security

### No-Logs Policy
- No internet activity logging
- No connection timestamp storage
- No IP address tracking
- Minimal data collection

### Data Protection
- End-to-end encryption
- Secure payment processing
- GDPR compliance ready
- Transparent privacy policy

## 📊 Analytics & Monitoring

### Firebase Integration
- Crash reporting with Crashlytics
- User analytics and engagement tracking
- Performance monitoring
- Custom event tracking

### Key Metrics
- Daily/Monthly Active Users
- Subscription conversion rates
- Ad revenue per user
- Connection success rates
- App store ratings

## 🧪 Testing

### Development Testing
```bash
# Run tests
npm test

# Type checking
npx tsc --noEmit

# Linting
npx eslint .
```

### Production Testing
- Test in-app purchases in sandbox
- Verify ad integration
- Test VPN functionality
- Cross-platform compatibility
- Performance testing

## 🚀 Deployment

### Build for Production
```bash
# Install EAS CLI
npm install -g @expo/eas-cli

# Build for Android
eas build --platform android --profile production

# Build for iOS
eas build --platform ios --profile production
```

### Store Submission
```bash
# Submit to Google Play
eas submit --platform android

# Submit to App Store
eas submit --platform ios
```

## 📈 Post-Launch

### Monitoring
- Track crash reports
- Monitor subscription metrics
- Analyze user feedback
- Performance optimization

### Updates
- Regular security updates
- Feature enhancements
- Bug fixes
- Server configuration updates

## 🆘 Support

### User Support
- Email: Zada21191@gmail.com
- In-app help section

### Developer Support
- Technical documentation
- API references
- Troubleshooting guides

## 📄 Legal

- [Privacy Policy](./PRIVACY_POLICY.md)
- [Terms of Service](./TERMS_OF_SERVICE.md)
- [Production Deployment Guide](./PRODUCTION_DEPLOYMENT_GUIDE.md)

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🎯 Roadmap

### Phase 1 (Current)
- ✅ Core VPN functionality
- ✅ Subscription monetization
- ✅ Rewarded ads
- ✅ Production deployment

### Phase 2 (Future)
- [ ] Advanced server selection
- [ ] Kill switch functionality
- [ ] Split tunneling
- [ ] Multi-device support

### Phase 3 (Future)
- [ ] Custom protocols
- [ ] Advanced analytics
- [ ] White-label solutions
- [ ] Enterprise features

---

**Made with ❤️ for secure internet browsing**

For production deployment assistance, refer to the [Production Deployment Guide](./PRODUCTION_DEPLOYMENT_GUIDE.md).