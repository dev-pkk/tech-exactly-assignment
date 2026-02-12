import { createAsyncThunk } from '@reduxjs/toolkit';
import * as storage from '@/utils/storage';
import { LoginParams, SignUpParams } from './types';
// import { DataResponse } from '@/api/types';
// import { resetAll } from '@/modules/app.action';
// import RealmManager from '@/modules/models';
// import { Realm } from '@realm/react';
// import { UserModel } from './model';

export const getAuthorization = createAsyncThunk(
  'auth/authrization',
  async (_, thunkAPI) => {
    try {
      const authorized = storage.load<boolean>('authorized');
      const userId = storage.load<number>('userId');
      if (authorized) {
        thunkAPI.dispatch(getProfile());
      }
      return { authorized, userId };
    } catch (error) {
      throw thunkAPI.rejectWithValue(error);
    }
  },
);

export const userLogin = createAsyncThunk(
  'auth/login',
  async (params: LoginParams, thunkAPI) => {
    try {
      // storage.save('authorized', true);
      // storage.saveString('token', data.access_token);
      // thunkAPI.dispatch(getProfile());
      // return data;
    } catch (error) {
      throw thunkAPI.rejectWithValue(error);
    }
  },
);

export const userSignUp = createAsyncThunk(
  'auth/signup',
  async (params: SignUpParams, thunkAPI) => {
    try {
      // const data = response.data.data;
      // return data;
    } catch (error) {
      throw thunkAPI.rejectWithValue(error);
    }
  },
);

export const getProfile = createAsyncThunk(
  'auth/profile',
  async (_, thunkAPI) => {
    try {
      // return data;
    } catch (error) {
      throw thunkAPI.rejectWithValue(error);
    }
  },
);

export const forgotPassword = createAsyncThunk(
  'auth/forgotPassword',
  async (email: string, thunkAPI) => {
    try {
      // return data;
    } catch (error) {
      throw thunkAPI.rejectWithValue(error);
    }
  },
);

export const logout = createAsyncThunk('auth/logout', async (_, thunkAPI) => {
  try {
    storage.remove('authorized');
    storage.remove('token');
    // return data;
  } catch (error) {
    throw thunkAPI.rejectWithValue(error);
  }
});
