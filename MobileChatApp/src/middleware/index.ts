// middleware/index.ts/usersOnline/usersOnlineSlice.js

import logger from "./logger";
import { createWebSocketMiddleware } from "./websocketMiddleware";

const wsMiddleware = createWebSocketMiddleware("ws://10.0.0.233:8080");

const middleware = [
  // logger,
  wsMiddleware,
];
export default middleware;
