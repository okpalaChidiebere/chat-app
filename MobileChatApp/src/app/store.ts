// app/store.js
import { combineReducers, configureStore } from "@reduxjs/toolkit";
import messages from "./features/messages/slice";
import conversationsReducer from "./features/conversations/slice";
import usersOnlineReducer from "./features/usersOnline/slice";
import wsSelfUser from "./features/wsSelfUser/slice";

import middleware from "../middleware";

const rootReducer = combineReducers({
  wsUser: wsSelfUser,
  messages,
  conversations: conversationsReducer,
  usersOnline: usersOnlineReducer,
});

const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(middleware),
});

export default store;
