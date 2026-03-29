export type chatSessionAction = {
  type: "JOIN_CHAT";
  username: string;
};

type JoinSession = {
  username?: string | null;
  hasJoined: boolean;
};

export function chatSessionReducer(
  state: JoinSession,
  action: chatSessionAction,
): JoinSession {
  switch (action.type) {
    case "JOIN_CHAT":
      return {
        ...state,
        username: action.username,
        hasJoined: true,
      };

    default:
      state;
  }
}
