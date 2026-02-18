# ✨ Lumina - Mindful Meditation & Wellness

Lumina is a premium, visually stunning mindfulness application built with **Expo** and **React Native**. It features a state-of-the-art **Glassmorphism** design system, immersive animations, and a curated user experience designed to foster inner peace and mental clarity.

## 🌟 Key Features

- **🚀 Interactive Onboarding**: A beautiful 3-step introduction with smooth transitions and gradient backgrounds.
- **🔐 Secure Auth Flow**: Premium Login and Sign-up screens featuring glassmorphism cards and haptic feedback.
- **📊 Personalized Dashboard**: Daily insights, mindful quotes, and quick-start categories (Sleep, Focus, Relax).
- **🎵 Immersive Session Player**: A full-screen meditation player with animated progress tracking and haptic controls.
- **📚 Meditation Library**: Category-based exploration of guided sessions with a sleek, responsive UI.
- **journal Mindful Journal**: Log your thoughts, track your mood, and reflect on your journey.
- **🏆 Progress Tracking**: Comprehensive profile statistics, daily streaks, and achievement badges.
- **⚙️ Deep Customization**: Advanced settings and notification management.

## 🛠️ Tech Stack

- **Framework**: [Expo](https://expo.dev/) (SDK 51+)
- **Navigation**: [Expo Router](https://docs.expo.dev/router/introduction/) (File-based routing)
- **Styling**: [NativeWind v4](https://www.nativewind.dev/) (Tailwind CSS for React Native)
- **Animations**: [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/)
- **UI Components**:
  - `expo-blur` for Glassmorphism effects
  - `expo-linear-gradient` for premium backgrounds
  - `lucide-react-native` for modern iconography
  - `expo-haptics` for tactile engagement
- **Icons**: [Lucide Icons](https://lucide.dev/)

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or later)
- npm or yarn
- Expo Go app on your physical device (optional but recommended)

### Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd Lumina
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npx expo start
   ```

4. **Open the app**:
   - Scan the QR code with your **Expo Go** app (Android) or Camera app (iOS).
   - Press `a` for Android emulator or `i` for iOS simulator.
   - Press `w` to run in the web browser.

## 🎨 Design Philosophy

Lumina is built with a focus on **Visual Excellence**. The UI utilizes:
- **HSL-tailored color palettes** (Midnight & Surface themes).
- **Glassmorphism**: Layered transparency using BlurView to create depth.
- **Micro-animations**: Subtle feedback on button presses and transitions using Reanimated.
- **Typography**: Modern, clean font hierarchy for maximum readability.

## 📁 Project Structure

```text
Lumina/
├── app/                  # Main application routes (Expo Router)
│   ├── (tabs)/          # Bottom Tab Navigator screens
│   ├── auth/            # Authentication screens
│   ├── session/         # Dynamic session player
│   └── _layout.tsx      # Root layout & providers
├── components/          # Reusable UI components
│   └── ui/              # Atom-level components (GlassCard, PrimaryButton)
├── assets/              # Images, fonts, and static resources
├── constants/           # Theme and layout constants
└── global.css           # NativeWind global styles
```

## 📜 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

