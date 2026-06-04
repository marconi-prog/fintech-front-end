import React, { useState } from 'react';
import SplashScreen from './src/screens/SplashScreen';
import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import HomeScreen from './src/screens/HomeScreen';
import ProfileScreen from './src/screens/ProfileScreen';
const screens = {
  splash: SplashScreen,
  login: LoginScreen,
  register: RegisterScreen,
  home: HomeScreen,
  profile: ProfileScreen,
};

export default function App() {
  const [screen, setScreen] = useState('splash');
  const Screen = screens[screen];
  return <Screen nav={setScreen} />;
}