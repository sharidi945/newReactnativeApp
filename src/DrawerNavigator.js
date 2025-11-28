import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import HomeScreen from './HomeScreen';      
import ProfileScreen from './ProfileScreen';
import LoginScreen from './LoginScreen';
import FileUpload from './FileUpload'

const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator initialRouteName="Home">
      <Drawer.Screen name="Home" component={HomeScreen} />
      <Drawer.Screen name="Profile" component={ProfileScreen} />
      <Drawer.Screen name="Login" component={LoginScreen} />
       <Drawer.Screen name="FileUpload" component={FileUpload} />
    </Drawer.Navigator>
  );
}
