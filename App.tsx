import React from 'react'
import AppNavigation from './app/navigation/AppNavigation'
import { TodoProvider } from './context/TodoContext';
import { StatusBar } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

const App = () => {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <StatusBar barStyle="dark-content" />
      <TodoProvider>
        <AppNavigation />
      </TodoProvider>
    </GestureHandlerRootView>
  );
}

export default App