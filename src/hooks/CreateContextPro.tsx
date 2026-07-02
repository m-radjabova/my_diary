import { useEffect, useMemo, useReducer, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { clearStoredAuth, getMe, getStoredAccessToken, logoutUser, persistTokens } from "../api/auth";
import { MyContext } from "../context/MyContext";
import type { AuthResponse, User } from "../types/types";

type Action =
  | { type: "SET_USER"; payload: User | null }
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "SET_LOGGING_OUT"; payload: boolean };

function reducer(state: { user: User | null; isLoading: boolean; isLoggingOut: boolean }, action: Action) {
  switch (action.type) {
    case "SET_USER":
      return { ...state, user: action.payload };
    case "SET_LOADING":
      return { ...state, isLoading: action.payload };
    case "SET_LOGGING_OUT":
      return { ...state, isLoggingOut: action.payload };
    default:
      return state;
  }
}

function CreateContextPro({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [state, dispatch] = useReducer(reducer, {
    user: null,
    isLoading: true,
    isLoggingOut: false,
  });

  async function refreshUser() {
    if (!getStoredAccessToken()) {
      dispatch({ type: "SET_USER", payload: null });
      dispatch({ type: "SET_LOADING", payload: false });
      return;
    }

    dispatch({ type: "SET_LOADING", payload: true });
    try {
      const user = await getMe();
      dispatch({ type: "SET_USER", payload: user });
    } catch {
      clearStoredAuth();
      dispatch({ type: "SET_USER", payload: null });
    } finally {
      dispatch({ type: "SET_LOADING", payload: false });
    }
  }

  useEffect(() => {
    refreshUser();
  }, []);

  function login(payload: AuthResponse) {
    persistTokens(payload);
    dispatch({ type: "SET_USER", payload: payload.user });
    dispatch({ type: "SET_LOADING", payload: false });
    queryClient.clear();
    navigate("/dashboard", { replace: true });
  }

  async function logout() {
    dispatch({ type: "SET_LOGGING_OUT", payload: true });
    try {
      await logoutUser();
    } catch {
      // Local cleanup still proceeds.
    } finally {
      clearStoredAuth();
      queryClient.clear();
      dispatch({ type: "SET_USER", payload: null });
      dispatch({ type: "SET_LOGGING_OUT", payload: false });
      navigate("/auth", { replace: true });
    }
  }

  function setUser(user: User | null) {
    dispatch({ type: "SET_USER", payload: user });
  }

  const value = useMemo(
    () => ({
      state,
      login,
      logout,
      refreshUser,
      setUser,
    }),
    [state],
  );

  return <MyContext.Provider value={value}>{children}</MyContext.Provider>;
}

export default CreateContextPro;
