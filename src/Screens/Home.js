import { View, Text,Button, StyleSheet } from 'react-native'
import React from 'react'

import { useNavigation } from '@react-navigation/native'

const Home = () => {
    const navigation =useNavigation();
  return (
    <View>
      <Text>Home</Text>
      <Button title ="About Screen" 
      onPress={() => navigation.navigate('About')}/>
    </View>
  )
}

export default Home

const styles=StyleSheet.create({

 


});