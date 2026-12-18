import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface UserProfile {
  name: string;
  email: string;
  avatarColor: string;
}

export interface AuthState {
  user: UserProfile | null;
}

const initialState: AuthState = {
  user: null,
};

const AVATAR_COLORS = ["#6366f1", "#059669", "#d97706", "#db2777", "#2563eb", "#7c3aed"];

function colorForName(name: string) {
  const index = name.charCodeAt(0) % AVATAR_COLORS.length;
  return AVATAR_COLORS[index] || AVATAR_COLORS[0];
}

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    // Mock auth: there's no backend/password check, this is just enough to
    // gate the dashboard behind a "signed in" state and let the profile be
    // customized, per the assignment's bonus requirement.
    signIn(state, action: PayloadAction<{ name: string; email: string }>) {
      state.user = {
        name: action.payload.name,
        email: action.payload.email,
        avatarColor: colorForName(action.payload.name),
      };
    },
    signOut(state) {
      state.user = null;
    },
    updateProfile(state, action: PayloadAction<{ name: string }>) {
      if (!state.user) return;
      state.user.name = action.payload.name;
      state.user.avatarColor = colorForName(action.payload.name);
    },
  },
});

export const { signIn, signOut, updateProfile } = authSlice.actions;
export default authSlice.reducer;
