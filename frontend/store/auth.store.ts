import { create } from "zustand";

interface AuthState {
  accessToken: string | null;
  isLoading: boolean;
  user: { id: string; email: string; name?: string | null } | null;
  setAccessToken: (token: string | null) => void;
  setIsLoading: (loading: boolean) => void;
  setUser: (user: AuthState["user"]) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  accessToken: null,
  isLoading: true,
  user: null,

  setAccessToken: (token) => set({ accessToken: token }),
  setIsLoading: (loading) => set({ isLoading: loading }),
  setUser: (user) => set({ user }),
  logout: () => set({ accessToken: null, user: null }),
}));
