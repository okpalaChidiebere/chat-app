export interface WsUser {
  avatar: string;
  userId: string; //most important data need. which is the userId we assign to the user when the connected to the ws socket
  username: string;
}
