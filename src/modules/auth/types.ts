import { LoadStatus } from '../types';

export interface AuthState {
  booting: LoadStatus;
  isAuthorized: boolean;
  userId?: number;

  loading: LoadStatus;
  loginValidationError?: Partial<LoginParams>;
  signupValidationError?: Partial<SignUpParams>;

  forgotPasswordLoading: LoadStatus;

  logoutLoading: LoadStatus;

  user?: ProfileResponse;
  error: any;
}

export interface LoginParams {
  email: string;
  password: string;
}

export interface SignUpParams {
  name: string;
  email: string;
  password: string;
}

export interface ProfileResponse {
  id: string;
  name: string;
  email: string;
  status: string;
  created_at: string;
  updated_at: string;
}
