import { View, Text } from 'react-native'
import React from 'react'
import { createDrawerNavigator } from '@react-navigation/drawer'
import Home from '../Screens/Home'
import About from '../Screens/About'


const Drawer = () => {
    const Drawer = createDrawerNavigator()
  return (
    <View>
     <Drawer.Navigator>
       < Drawer.Screen name="Home" component={Home}/> 
       < Drawer.Screen name="About" component={About}/> 
      
     </Drawer.Navigator>

    </View>
  )
}

export default Drawer