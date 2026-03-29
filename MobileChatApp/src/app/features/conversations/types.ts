import { IMessage } from "react-native-gifted-chat";

export type IMessageRedux = Omit<IMessage, "createdAt"> & {
  createdAt: number;
};
