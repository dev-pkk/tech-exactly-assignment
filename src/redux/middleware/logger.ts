import { Middleware, UnknownAction } from '@reduxjs/toolkit';

export const errorLogger: Middleware = () => next => (act: unknown) => {
  const action = act as UnknownAction;
  if (action.type.endsWith('/rejected')) {
    console.group(`\x1b\x1b[41m Error at ${action.type} \x1b[0m`);
    console.log('\x1b[31mPayload:\x1b[0m', action.payload);
    console.groupEnd();
  }
  return next(action);
};
