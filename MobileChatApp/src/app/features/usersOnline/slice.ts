// features/usersOnline/slice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { WsUser } from "../wsSelfUser/types";
import { RootState } from "../../types";

const initialState: WsUser[] = [];

const usersOnlineSlice = createSlice({
  name: "usersOnline",
  initialState,
  reducers: {
    receiveOnlineUsers: (state, action: PayloadAction<WsUser[]>) => {
      return action.payload;
    },
  },
});

export const { receiveOnlineUsers } = usersOnlineSlice.actions;
export const selectUsersOnline = (state: RootState) => state.usersOnline;
export default usersOnlineSlice.reducer;
