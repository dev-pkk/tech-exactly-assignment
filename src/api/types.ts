import { ErrorCode } from './api-helper';

export type ErrorResponseData = {
  data: string;
  code: ErrorCode;
  message?: string;
  errors?: ValidationError;
};

export type DataResponse<T extends object | undefined> = {
  ok: boolean;
  code: string;
  message: string;
  data: T;
  errors?: [];
};

export type ValidationError = FieldError[];
export interface FieldError {
  code: string;
  field: string;
  message: string;
}
