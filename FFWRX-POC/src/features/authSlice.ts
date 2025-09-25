import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

export interface AuthState {
  token: string | null;
  user: { email: string } | null;
}

const initialState: AuthState = {
  token: null,
  user: null,
};

interface LoginPayload {
  email: string;
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action: PayloadAction<LoginPayload>) => {
      // Simulate a token generation
      state.token = 'fake-token-' + Math.random().toString(36).slice(2);
      state.user = { email: action.payload.email };
    },
    logout: (state) => {
      state.token = null;
      state.user = null;
    },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;
