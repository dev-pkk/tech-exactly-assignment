import { configureStore, Middleware } from '@reduxjs/toolkit';
import { rootReducer } from './reducer';
// import { injectStore as apiInjectStore } from '@/api';
import { errorLogger } from './middleware/logger';

const middlewares: Middleware[] = [errorLogger];

export const store = configureStore({
  reducer: rootReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware().concat(middlewares),
  devTools: __DEV__,
});

// apiInjectStore(store);
