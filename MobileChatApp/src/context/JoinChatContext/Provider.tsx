import { use, createContext, type PropsWithChildren, useReducer } from "react";
import { chatSessionReducer } from "./reducer";

const AuthContext = createContext<{
  joinChat: (username: string) => void;
  username?: string | null;
  hasJoined: boolean;
}>({
  joinChat: () => null,
  username: null,
  hasJoined: false,
});

// Use this hook to access the user info.
export function useAuthSession() {
  const value = use(AuthContext);
  if (!value) {
    throw new Error("useSession must be wrapped in a <SessionProvider />");
  }

  return value;
}

export function AuthSessionProvider({ children }: PropsWithChildren) {
  const [state, dispatch] = useReducer(chatSessionReducer, {
    hasJoined: false,
    username: null,
  });

  return (
    <AuthContext.Provider
      value={{
        joinChat: (username) => {
          dispatch({ type: "JOIN_CHAT", username });
        },
        username: state.username,
        hasJoined: state.hasJoined,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
