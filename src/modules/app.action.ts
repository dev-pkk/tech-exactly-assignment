import { createAction } from '@reduxjs/toolkit';

/**
 * Global Redux action to reset the entire store state.
 *
 * This action is dispatched in scenarios such as:
 * - User logout
 * - Authentication expiration or failure
 * - Any event requiring a full store reset
 *
 * All Redux slices should handle this action by returning their initial state.
 * This ensures that the entire application state is cleared and restored to defaults.
 */
export const resetAll = createAction('RESET_ALL');
