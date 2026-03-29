import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { WsUser } from "./types";
import { RootState } from "../../types";

const initialState: WsUser | null = null;

const wsSelfUserSlice = createSlice({
  name: "wsUser",
  initialState,
  reducers: {
    setWsUser: (state, action: PayloadAction<WsUser>) => {
      return action.payload;
    },
  },
});

export const { setWsUser } = wsSelfUserSlice.actions;
export const selectWsUserState = (state: RootState) => state.wsUser;
export default wsSelfUserSlice.reducer;
