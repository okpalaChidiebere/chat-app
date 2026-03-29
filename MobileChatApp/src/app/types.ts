// app/types.ts

import store from "./store";
import { Middleware, ThunkAction, UnknownAction } from "@reduxjs/toolkit";

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
export type MiddleWare = Middleware<{}, RootState, AppDispatch>;
export type AppThunk<ReturnType = any> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  UnknownAction
>;
