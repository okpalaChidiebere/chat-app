import { createAction } from "@reduxjs/toolkit";

export const wsConnect = createAction<void>("ws/connect");
export const wsDisconnect = createAction<void>("ws/disconnect");
