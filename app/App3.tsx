import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import RegistrationForm from './RegistrationForm';

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <RegistrationForm />
    </SafeAreaView>
  );
}
