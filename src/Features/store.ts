
import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../Features/loginSlice';
import todoReducer from '../Features/TodoSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    todo: todoReducer,
  },
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;

// Inferred type: {auth: AuthState}
export type AppDispatch = typeof store.dispatch;
 