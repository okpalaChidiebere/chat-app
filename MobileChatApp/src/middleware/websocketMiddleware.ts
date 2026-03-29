import { Action, Middleware, MiddlewareAPI } from "@reduxjs/toolkit";
import { AppDispatch, RootState } from "../app/types";
import { setWsUser } from "../app/features/wsSelfUser/slice";
import { wsConnect, wsDisconnect } from "../app/features/wsConn/action";
import { receiveOnlineUsers } from "../app/features/usersOnline/slice";
import {
  addPrivateConversation,
  handleReceiveConversations,
} from "../app/features/conversations/slice";
import { sendMessage } from "../app/features/chats/actions";

const actionMap: Record<string, string> = {
  "chat/sendMessage": "message",
  "chat/joinRoom": "join",
};

export const createWebSocketMiddleware = (url: string): Middleware => {
  let ws: WebSocket | null = null;

  return (store: MiddlewareAPI<AppDispatch, RootState>) => {
    const connect = () => {
      if (ws) return;

      ws = new WebSocket(url);

      ws.onopen = () => {
        // store.dispatch({ type: "WS_CONNECTED" });
      };

      ws.onmessage = (event: MessageEvent) => {
        const data = JSON.parse(event.data);

        const handlers: Record<string, () => void> = {
          message: () => store.dispatch(sendMessage(data)),

          users_online: () => {
            // console.log({ usersON: data.usersOnline });
            store.dispatch(receiveOnlineUsers(data.usersOnline));
            store.dispatch(
              handleReceiveConversations({ usersOnline: data.usersOnline }),
            );
          },

          self_user: () => store.dispatch(setWsUser(data.data)),

          [addPrivateConversation.type]: () =>
            store.dispatch(addPrivateConversation(data.data)),
        };

        handlers[data.type]?.();
      };

      ws.onerror = (e: any) => {
        // an error occurred
        console.log("wsError: ", e.message);
      };

      ws.onclose = () => {
        ws = null;
        // store.dispatch({ type: "WS_DISCONNECTED" });
      };
    };

    const disconnect = () => {
      ws?.close();
      ws = null;
    };

    return (next) => (action: Action & { meta?: any; payload?: any }) => {
      switch (action.type) {
        case wsConnect.type:
          connect();
          break;

        case wsDisconnect.type:
          disconnect();
          break;
      }

      if ("meta" in action && action.meta?.ws) {
        const payload = action.payload;

        const normalizedPayload =
          payload && typeof payload === "object" && "action" in payload
            ? payload
            : { action: actionMap[action.type] || action.type, payload };

        waitForSocket(ws, () => ws?.send(JSON.stringify(normalizedPayload)));
      }

      return next(action);
    };
  };
};

function waitForSocket(wsConn: WebSocket, callback: () => void, retries = 0) {
  if (retries > 50) return; // stop after ~500ms

  setTimeout(() => {
    if (wsConn?.readyState === WebSocket.OPEN) {
      callback();
    } else {
      waitForSocket(wsConn, callback, retries + 1);
    }
  }, 10);
}

/** I learned how to implement this from here
 * https://github.com/igormael/react-redux-websocket
 */
