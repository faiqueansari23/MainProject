import 'react-native-reanimated'; 
import 'react-native-gesture-handler';
import {AppRegistry} from 'react-native';
import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import AppNavigator from './Components/Navigation/AppNavigator'

const App = () => {
  return (
    <SafeAreaView style={styles.container}>
      <AppNavigator />
    </SafeAreaView>
  )
}

export default App

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff', // 👈 iOS background white fix
    
  },
 
})
