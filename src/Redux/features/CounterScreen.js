import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement } from '../CounterSlice';

const CounterComponent = () => {
  const count = useSelector(state => state.counter.value);
  const dispatch = useDispatch();

  const increment2=()=>{

    dispatch(increment());
  }

  return (
    <View style={styles.container}>
      <Text>Count: {count}</Text>
      <Button title="Increment" onPress={()=>increment2()} />
      <Button title="Decrement" onPress={() => dispatch(decrement())} />
    </View>
  );
};

export default CounterComponent;


const styles=StyleSheet.create({

 container:{
  flex:1,
  backgroundColor:'gray',
  justifyContent:'center'
  
 }


});
