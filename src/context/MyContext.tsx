import { createContext } from "react";
import type { AuthResponse, User } from "../types/types";

export interface AuthState {
  user: User | null;
  isLoading: boolean;
  isLoggingOut: boolean;
}

export interface AuthContextValue {
  state: AuthState;
  login: (payload: AuthResponse) => void;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
  setUser: (user: User | null) => void;
}

export const MyContext = createContext<AuthContextValue | undefined>(undefined);
