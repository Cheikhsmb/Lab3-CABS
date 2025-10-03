import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import TodoList from './TodoList';

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <TodoList />
    </SafeAreaView>
  );
}