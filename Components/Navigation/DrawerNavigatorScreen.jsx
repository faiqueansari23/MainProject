import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {createDrawerNavigator} from '@react-navigation/drawer';
import BottomNavigatorScreen from './BottomNavigatorScreen';
import CustomDrawerContent from './CustomDrawerContent';



const Drawer = createDrawerNavigator();

const DrawerNavigatorScreen = () => {
  return (
     <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: true,
        drawerStyle: {
          backgroundColor: '#f4f4f4',
          width: 260,
        },
      }}
    >
      <Drawer.Screen
       name="BottomNavigatorScreen" 
       component={BottomNavigatorScreen} 
       options={{ title: 'MacBook' }}
       />
    </Drawer.Navigator>
  );
};

export default DrawerNavigatorScreen;

const styles = StyleSheet.create({});