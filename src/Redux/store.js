import { configureStore } from '@reduxjs/toolkit';
import counterreducer from './CounterSlice';

const store = configureStore({
  reducer: {
    counter: counterreducer,
  },
});

export default store;