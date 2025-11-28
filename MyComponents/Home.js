import { View, Text,Button } from 'react-native'
import React from 'react'

import { useNavigation } from '@react-navigation/native'

const Home = () => {
    const navigation = useNavigation();
  return (
    <View>
      <Text>Home</Text>
      <Button title= "About Screen" onPress={()=>navigation.navigate('Header')}/>
    </View>
  )
}

export default Home
