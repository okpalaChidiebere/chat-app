// features/messages/slice.js
import { createSlice } from "@reduxjs/toolkit";
import { RootState } from "../../types";
import { IMessageRedux } from "../conversations/types";
import { sendMessage } from "../chats/actions";

const initialState: IMessageRedux[] = [];

const messages = createSlice({
  name: "messages",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(sendMessage, (state, action) => {
      const { message } = action.payload;

      const currMessages = state || [];
      const updatedMessages = [message, ...currMessages];

      return updatedMessages;
    });
  },
});

export const selectMessagesState = (state: RootState) => state.messages;

export default messages.reducer;
