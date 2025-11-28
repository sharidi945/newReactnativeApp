import React from 'react';
import { StyleSheet, ImageBackground, StatusBar, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <StatusBar translucent backgroundColor="transparent" />
      
      <ImageBackground
        source={require('../assests/Image.png')} 
        style={styles.image}
        resizeMode="cover"
      />

    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  image: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  animation: {
    width: 250,
    height: 250,
  },
});
