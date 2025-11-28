
import { NewAppScreen } from '@react-native/new-app-screen';
import { StatusBar, StyleSheet, Text, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import Header from './MyComponents/Header'
import Routes from './src/Navigation/Routes';
import 'react-native-gesture-handler';
import CounterScreen from './src/Redux/features/CounterScreen'
import DrawerNavigator from './src/DrawerNavigator';
import { NavigationContainer } from '@react-navigation/native';
import Practice from './Practice'

function App() {


  return (
   //<View style={styles.container}>
     //<Practice/>
   //</View>

    <NavigationContainer>
         <DrawerNavigator/>
      </NavigationContainer>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor:'white'
  },
});

export default App;
