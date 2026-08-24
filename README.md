# Bwshnafa Mobile App 📱

A modern, professional React Native mobile application built with Expo and TypeScript.

## Features

✨ **Core Features:**
- 🎨 Beautiful UI/UX with custom theming
- 🔐 Secure authentication system
- 📱 Cross-platform (iOS & Android)
- ⚡ High performance with optimized rendering
- 🌐 API integration with error handling
- 💾 Local data persistence
- 🧪 Comprehensive testing coverage

## Tech Stack

- **Framework**: React Native with Expo
- **Language**: TypeScript
- **State Management**: Zustand
- **Navigation**: Expo Router & React Navigation
- **API Client**: Axios
- **Storage**: AsyncStorage
- **Testing**: Jest & React Testing Library

## Getting Started

### Prerequisites

- Node.js 18+ or higher
- npm or yarn or pnpm
- Expo CLI: `npm install -g expo-cli`
- iOS: Xcode (macOS only)
- Android: Android Studio

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/bwshnaftjmal2025/bwshnafa-2025.git
   cd bwshnafa-2025
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   # or
   npm install
   ```

3. **Start the development server**
   ```bash
   pnpm start
   # or
   npm start
   ```

### Running on Devices

**iOS (macOS only)**
```bash
pnpm ios
```

**Android**
```bash
pnpm android
```

**Web**
```bash
pnpm web
```

## Project Structure

```
src/
├── app/                    # Expo Router app directory
│   ├── (tabs)/            # Tab navigation layout
│   ├── auth/              # Authentication screens
│   └── index.tsx          # Root entry point
├── components/            # Reusable UI components
│   ├── Button.tsx
│   ├── Card.tsx
│   └── LoadingSpinner.tsx
├── screens/              # Full screen components
├── services/             # API & external services
│   ├── api.ts           # API client configuration
│   └── storage.ts       # Storage utilities
├── store/               # Zustand state management
│   └── app.store.ts
├── hooks/               # Custom React hooks
├── utils/               # Utility functions
├── types/               # TypeScript type definitions
└── styles/              # Global styles & themes
```

## Development Workflow

### Code Quality

**Lint code**
```bash
pnpm lint
```

**Fix linting errors**
```bash
pnpm lint:fix
```

**Run tests**
```bash
pnpm test
```

### Git Workflow

1. Create a feature branch: `git checkout -b feature/your-feature`
2. Make your changes
3. Commit: `git commit -m "feat: add new feature"`
4. Push: `git push origin feature/your-feature`
5. Create a Pull Request

## Building & Deployment

### EAS Build (Recommended)

**Prerequisites**: EAS CLI installed (`npm install -g eas-cli`)

**Build APK (Android)**
```bash
pnpm build -- --platform android
```

**Build IPA (iOS)**
```bash
pnpm build -- --platform ios
```

**Submit to stores**
```bash
pnpm submit
```

### Manual Build

**Android**
```bash
eas build --platform android
```

**iOS**
```bash
eas build --platform ios
```

## API Integration

### Making API Requests

```typescript
import { apiClient } from '@/services/api';

// GET request
const data = await apiClient.get('/endpoint');

// POST request
const response = await apiClient.post('/endpoint', { key: 'value' });

// Error handling
try {
  const data = await apiClient.get('/data');
} catch (error) {
  console.error('API Error:', error.message);
}
```

## State Management

Using Zustand for simple and scalable state management:

```typescript
import { create } from 'zustand';

const useAppStore = create((set) => ({
  user: null,
  setUser: (user) => set({ user }),
  logout: () => set({ user: null }),
}));

// In components
const user = useAppStore((state) => state.user);
```

## Styling

Global styles and theme configuration:

```typescript
// src/styles/theme.ts
export const theme = {
  colors: {
    primary: '#007AFF',
    secondary: '#5AC8FA',
    background: '#FFFFFF',
    text: '#000000',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
};
```

## Environment Variables

Create `.env` and `.env.production`:

```env
REACT_APP_API_URL=http://localhost:3000
REACT_APP_API_KEY=your-api-key
```

## Testing

**Run all tests**
```bash
pnpm test
```

**Watch mode**
```bash
pnpm test -- --watch
```

**Coverage report**
```bash
pnpm test -- --coverage
```

## Troubleshooting

### Common Issues

**Problem**: "Metro bundler crashed"
```bash
# Solution:
rm -rf node_modules
pnpm install
pnpm start --reset-cache
```

**Problem**: iOS build fails
```bash
# Solution:
cd ios
pod install
cd ..
pnpm ios
```

**Problem**: Android SDK not found
```bash
# Set ANDROID_SDK_ROOT environment variable
export ANDROID_SDK_ROOT=~/Library/Android/sdk
```

## Performance Tips

- Use React.memo for expensive components
- Implement FlatList for large lists
- Lazy load screens with React.lazy
- Optimize images and assets
- Use production builds for testing

## Security Best Practices

- ✅ Never commit sensitive keys to git
- ✅ Use `.env` files for configuration
- ✅ Validate user inputs
- ✅ Use HTTPS for API calls
- ✅ Store sensitive data in secure storage
- ✅ Implement proper error handling

## Contributing

We welcome contributions! Please:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Write/update tests
5. Submit a Pull Request

See [CONTRIBUTING.md](./CONTRIBUTING.md) for detailed guidelines.

## License

MIT © 2025 Jamal Bushnafa

## Support

- 📧 Email: bwshnaftjmal8@gmail.com
- 🐛 Issues: [GitHub Issues](https://github.com/bwshnaftjmal2025/bwshnafa-2025/issues)
- 💬 Discussions: [GitHub Discussions](https://github.com/bwshnaftjmal2025/bwshnafa-2025/discussions)

## Changelog

See [CHANGELOG.md](./CHANGELOG.md) for version history and updates.

---

**Built with ❤️ by Jamal Bushnafa**
