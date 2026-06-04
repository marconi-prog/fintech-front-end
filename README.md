# fintech — Mobile UI

A **Mobile UI** built with **React Native** and **Expo**, featuring 5 screens with a modern dark mode design.

---

## Technologies

- React Native
- Expo
- JavaScript (ES6+)
- StyleSheet API
- React Hooks

---

## Architecture

The project follows a **component-based architecture**, separating responsibilities into:

- Screens
- Components
- Theme

Project structure:

```bash
src/
├── screens/
│   ├── SplashScreen.js
│   ├── LoginScreen.js
│   ├── RegisterScreen.js
│   ├── HomeScreen.js
│   └── ProfileScreen.js
├── components/
│   ├── Btn.js
│   └── Field.js
└── theme.js
```

## Application Flow

1. User opens the app and sees the Splash screen
2. User navigates to Login or Register
3. After authentication, user is redirected to Home
4. User can navigate to Profile from Home

Simplified flow:

```bash
Splash → Login → Home → Profile
       ↘ Register ↗
```

## Features

- Splash screen with branding
- Login with e-mail and password
- Register with password strength indicator
- Home dashboard with stats and recent activity
- Profile screen with menu and logout
- Dark mode design
- Component-based navigation via local state

---

## Running the Project

**1. Clone the repository**

```bash
git clone https://github.com/seuusuario/meuapp.git
cd meuapp
```

**2. Install dependencies**

```bash
npm install
```

**3. Start the app**

```bash
# Web
npx expo start --web

# Android
npm run android

# iOS
npm run ios
```

---

## Screens

| Screen | Description |
|--------|-------------|
| Splash | Entry screen with logo and access buttons |
| Login | Email and password form with Google option |
| Register | Sign up form with password strength indicator |
| Home | Dashboard with stats, banner and recent activity |
| Profile | Avatar, statistics and settings menu |

---

### Author

**Marco** `Mobile Developer`
