import { createNativeStackNavigator } from "@react-navigation/native-stack"
import { NavigationContainer } from "@react-navigation/native"
import About from "../Screens/About"
import Home from "../Screens/Home"
import  Drawer from "./Drawer"

const Routes = () => {
const Stack = createNativeStackNavigator();
  return (
   <NavigationContainer>
       <Drawer/>
      <Stack.Navigator initialRouteName="Home">
       <Stack.Screen name="Home" component={Home} />
       <Stack.Screen name="About" component={About} />
      <Stack.Screen name="Login" component={Login} />
     </Stack.Navigator>

    </NavigationContainer>
  )
}

export default Routes