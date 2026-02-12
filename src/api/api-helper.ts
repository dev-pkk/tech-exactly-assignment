import { ErrorResponseData, ValidationError } from './types';

function setNested<Type>(obj: Type, path: string, value: any) {
  const keys = path.replace(/\[(\d+)\]/g, '.$1').split('.');
  let curr: any = obj;

  keys.forEach((key, idx) => {
    if (idx === keys.length - 1) {
      curr[key as keyof Type] = value;
    } else {
      if (!(key in curr)) {
        curr[key] = /^\d+$/.test(keys[idx + 1]) ? [] : {};
      }
      curr = curr[key];
    }
  });

  return obj;
}

export function buildError<Type>(error?: ValidationError): Partial<Type> {
  return (
    error?.reduce((acc: Partial<Type>, value: any) => {
      setNested(acc, value.field, value.message);
      return acc;
    }, {} as Partial<Type>) ?? {}
  );
}

export enum ErrorCode {
  VALIDATION = 'VALIDATION_ERROR',
  TOKEN = 'AUTH.TOKEN_ISSUE',
  AUTHENTICATION_FAILED = 'AUTH.AUTHENTICATION_FAILED',
}

export const isObject = (thing: unknown) =>
  thing !== null && typeof thing === 'object';

export function isValidationError(
  payload: unknown,
): payload is ErrorResponseData {
  return (
    isObject(payload) &&
    'code' in payload &&
    payload.code === ErrorCode.VALIDATION
  );
}
