import { combineReducers } from '@reduxjs/toolkit';
import { authReducer } from '@/modules/auth/slices';

export const rootReducer = combineReducers({
  auth: authReducer,
});
