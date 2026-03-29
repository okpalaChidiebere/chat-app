import { Action, Middleware, MiddlewareAPI } from "@reduxjs/toolkit";
import { AppDispatch, RootState } from "../app/types";

const logger: Middleware =
  (store: MiddlewareAPI<AppDispatch, RootState>) =>
  (next) =>
  (action: Action) => {
    console.group(action.type);
    console.log("The action: ", action);
    const result = next(action);
    console.log("The new state: ", store.getState());
    console.groupEnd();
    return result;
  };

export default logger;
