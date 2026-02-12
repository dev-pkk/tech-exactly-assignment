import { createSlice } from '@reduxjs/toolkit';
import { AuthState, LoginParams, SignUpParams } from './types';
import { resetAll } from '../app.action';
import {
  forgotPassword,
  getAuthorization,
  getProfile,
  logout,
  userLogin,
  userSignUp,
} from './thunks';
import { buildError, isValidationError } from '@/api/api-helper';

export const authState: AuthState = {
  booting: 'loading',
  isAuthorized: false,

  loading: 'idle',
  logoutLoading: 'idle',
  forgotPasswordLoading: 'idle',

  error: undefined,
};

export const authSlice = createSlice({
  name: 'auth',
  initialState: authState,
  reducers: {
    resetLoading: state => {
      state.loading = 'idle';
    },
    resetLoginValidationError: state => {
      state.loginValidationError = undefined;
    },
    resetSignupValidationError: state => {
      state.signupValidationError = undefined;
    },
  },
  extraReducers: builder => {
    // Reset All
    builder.addCase(resetAll, () => ({
      ...authState,
      initialRouteName: 'Login',
      booting: 'loaded',
    }));
    // Get Authorization
    builder
      .addCase(getAuthorization.fulfilled, (state, action) => {
        state.isAuthorized = action.payload.authorized ?? false;
        state.userId = action.payload.userId;
        state.booting = 'loaded';
      })
      .addCase(getAuthorization.rejected, (state, action) => {
        state.error = action.payload;
        state.booting = 'failed';
      });
    // Login
    builder
      .addCase(userLogin.pending, state => {
        state.loading = 'loading';
        state.error = undefined;
      })
      .addCase(userLogin.fulfilled, state => {
        state.loginValidationError = undefined;
        state.isAuthorized = true;
        state.loading = 'loaded';
      })
      .addCase(userLogin.rejected, (state, action) => {
        if (isValidationError(action.payload)) {
          state.loginValidationError = buildError<LoginParams>(
            action.payload.errors,
          );
        } else {
          state.loginValidationError = undefined;
        }
        state.error = action.payload;
        state.loading = 'failed';
      });
    // SignUp
    builder
      .addCase(userSignUp.pending, state => {
        state.loading = 'loading';
        state.error = undefined;
      })
      .addCase(userSignUp.fulfilled, state => {
        state.signupValidationError = undefined;
        state.loading = 'loaded';
      })
      .addCase(userSignUp.rejected, (state, action) => {
        if (isValidationError(action.payload)) {
          state.signupValidationError = buildError<SignUpParams>(
            action.payload.errors,
          );
        } else {
          state.signupValidationError = undefined;
        }
        state.error = action.payload;
        state.loading = 'failed';
      });
    // Me
    builder
      .addCase(getProfile.pending, state => {
        state.loading = 'loading';
        state.error = undefined;
      })
      .addCase(getProfile.fulfilled, state => {
        // state.userId = action.payload.id;
        // state.user = action.payload;
        state.loading = 'loaded';
      })
      .addCase(getProfile.rejected, (state, action) => {
        state.error = action.payload;
        state.loading = 'failed';
      });
    // Forgot Password
    builder
      .addCase(forgotPassword.pending, state => {
        state.forgotPasswordLoading = 'loading';
        state.error = undefined;
      })
      .addCase(forgotPassword.fulfilled, state => {
        state.forgotPasswordLoading = 'loaded';
      })
      .addCase(forgotPassword.rejected, (state, action) => {
        state.error = action.payload;
        state.forgotPasswordLoading = 'failed';
      });
    // Logout
    builder
      .addCase(logout.pending, state => {
        state.logoutLoading = 'loading';
        state.error = undefined;
      })
      .addCase(logout.fulfilled, state => {
        state.isAuthorized = false;
        state.logoutLoading = 'loaded';
      })
      .addCase(logout.rejected, (state, action) => {
        state.error = action.payload;
        state.logoutLoading = 'failed';
      });
  },
});

export const authReducer = authSlice.reducer;
export const authActions = authSlice.actions;
