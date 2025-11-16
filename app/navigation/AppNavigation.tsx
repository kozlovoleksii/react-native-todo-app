import React from 'react'
import {createNativeStackNavigator} from "@react-navigation/native-stack"
import { NavigationContainer } from '@react-navigation/native'
import WelcomeScreen from "../screens/WelcomeScreen";
import AddTodo from "../screens/AddTodo";
import TodoList from "../screens/TodoList";
import Home from '../screens/Home';


export type RootStackParamList = {
  welcome: undefined;
  home: undefined;
  addTodo: undefined;
  todoList: undefined;
};

const AppNavigation = () => {
   const Stack = createNativeStackNavigator<RootStackParamList>();
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="welcome"
          component={WelcomeScreen}
          options={{ headerShown: false }}
        ></Stack.Screen>
        <Stack.Screen
          name="home"
          component={Home}
          options={{ headerShown: false }}
        ></Stack.Screen>
        <Stack.Screen
          name="addTodo"
          component={AddTodo}
          options={{ headerShown: false }}
        ></Stack.Screen>
        <Stack.Screen
          name="todoList"
          component={TodoList}
          options={{ headerShown: false }}
        ></Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default AppNavigation