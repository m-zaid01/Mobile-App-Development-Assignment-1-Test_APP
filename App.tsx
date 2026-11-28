import React, { useState } from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import LoginScreen from './src/screens/LoginScreen';
import SignUpScreen from './src/screens/SignUpScreen';
import { ScreenName, User } from './src/types/user';

function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();
  const [users, setUsers] = useState<User[]>([]);
  const [currentScreen, setCurrentScreen] = useState<ScreenName>('signup');

  const handleRegister = (newUser: User) => {
    setUsers(prevUsers => [...prevUsers, newUser]);
    setCurrentScreen('login');
  };

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: safeAreaInsets.top,
          paddingBottom: safeAreaInsets.bottom,
        },
      ]}>
      {currentScreen === 'signup' ? (
        <SignUpScreen
          onRegister={handleRegister}
          onSwitchToLogin={() => setCurrentScreen('login')}
        />
      ) : (
        <LoginScreen
          users={users}
          onSwitchToSignUp={() => setCurrentScreen('signup')}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
});

export default App;
