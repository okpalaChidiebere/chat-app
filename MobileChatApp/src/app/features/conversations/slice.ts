// features/conversations/slice.js
import {
  createAsyncThunk,
  createSelector,
  createSlice,
  PayloadAction,
} from "@reduxjs/toolkit";
import { RootState } from "../../types";
import { WsUser } from "../wsSelfUser/types";
import { IMessageRedux } from "./types";

export const handleReceiveConversations = createAsyncThunk<
  void,
  { usersOnline: WsUser[] },
  { state: RootState }
>(
  "conversations/handleReceiveConversations",
  async ({ usersOnline }, { dispatch, getState }) => {
    /**
     * SIDE NOTE: with new users coming online, if we need to fetch previous message history between the logged user
     * and these users and populate the conversation store slice, we can do them here.
     */

    const { conversations } = getState();
    let currConversations = { ...conversations };
    console.log({ conversations, usersOnline });

    for (let i = 0; i < usersOnline.length; i++) {
      const userId = usersOnline[i].userId;
      if (currConversations[userId] === undefined) {
        currConversations[userId] = {
          messages: [],
          username: usersOnline[i].username,
        };
      }
    }

    console.log({ currConversations });
    dispatch(receiveConversations(currConversations));
  },
);

type ConversationsState = {
  [key: string]: { username: string; messages: IMessageRedux[] };
};

const initialState: ConversationsState = {};

const conversations = createSlice({
  name: "conversations",
  initialState,
  reducers: {
    receiveConversations: (
      state,
      action: PayloadAction<ConversationsState>,
    ) => {
      return action.payload;
    },

    addPrivateConversation: {
      reducer: (
        state,
        action: PayloadAction<
          { to: string; message: IMessageRedux },
          string,
          { ws?: boolean }
        >,
      ) => {
        const { to, message } = action.payload;

        const currMessages = state[to]?.messages || [];
        const updatedMessages = [message, ...currMessages];

        state[to] = {
          ...state[to],
          messages: updatedMessages,
        };
      },

      prepare: (
        payload: { to: string; message: IMessageRedux },
        ws: boolean = false,
      ) => ({
        payload,
        meta: { ws },
      }),
    },
  },
});

export const { receiveConversations, addPrivateConversation } =
  conversations.actions;
export const selectConversationsState = (state: RootState) =>
  state.conversations;
export const selectMessagesUserId = (userId: string) =>
  createSelector([selectConversationsState], (state) => {
    return state[userId].messages.map((msg) => ({
      ...msg,
      createdAt: new Date(msg.createdAt),
    }));
  });

export default conversations.reducer;
