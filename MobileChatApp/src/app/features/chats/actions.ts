import { createAction, createAsyncThunk } from "@reduxjs/toolkit";
import { wsConnect } from "../wsConn/action";
import { IMessageRedux } from "../conversations/types";

// payload shape for WS messages
type WsMessagePayload =
  | { type: "message"; message: string }
  | { type: "join"; username: string };

type WsMeta = { ws: true };

// export const sendMessage = createAction(
//   "message",
//   (payload: { to: string; message: IMessageRedux }, ws = false) => ({
//     payload,
//     meta: { ws },
//   }),
// );

export const sendMessage = createAction(
  "message",
  (message: IMessageRedux, ws: boolean = false) => ({
    payload: { message },
    meta: { ws },
  }),
);

// joinChat
export const joinChatAction = createAction("chat/join", (username: string) => ({
  payload: {
    action: "join",
    username,
  } as const,
  meta: { ws: true } as WsMeta,
}));

export const joinChat = createAsyncThunk(
  "chat/joinThunk",
  async (username: string, { dispatch }) => {
    dispatch(wsConnect());
    dispatch(joinChatAction(username));
  },
);
