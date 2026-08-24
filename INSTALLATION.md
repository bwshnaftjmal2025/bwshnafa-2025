# Bwshnafa Mobile App - Installation Guide

## Quick Start

### 1. Clone the Repository
```bash
git clone https://github.com/bwshnaftjmal2025/bwshnafa-2025.git
cd bwshnafa-2025
```

### 2. Install Dependencies
```bash
pnpm install
# or
npm install
```

### 3. Start Development
```bash
pnpm start
```

### 4. Run on Device
- **iOS**: Press `i` or `pnpm ios`
- **Android**: Press `a` or `pnpm android`
- **Web**: Press `w` or `pnpm web`

## Project Structure

```
src/
├── app/              # Expo Router app directory
│   ├── (tabs)/      # Tab navigation screens
│   ├── auth/        # Authentication screens
│   └── _layout.tsx  # Root layout
├── screens/         # Full screen components
├── components/      # Reusable UI components
├── services/        # API & external services
├── store/          # State management (Zustand)
├── hooks/          # Custom React hooks
├── types/          # TypeScript definitions
└── styles/         # Theme & global styles
```

## Available Scripts

- `pnpm start` - Start dev server
- `pnpm ios` - Run on iOS
- `pnpm android` - Run on Android
- `pnpm web` - Run on web
- `pnpm lint` - Lint code
- `pnpm lint:fix` - Fix linting issues
- `pnpm test` - Run tests

## Support

Email: bwshnaftjmal8@gmail.com
