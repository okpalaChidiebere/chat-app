import { useLocalSearchParams } from "expo-router";
import { GiftedChat, IMessage } from "react-native-gifted-chat"; //https://github.com/FaridSafi/react-native-gifted-chat
import {
  useKeyboardHeight,
  useStoreDispatch,
  useStoreSelector,
} from "../../hooks";
import { useCallback } from "react";
import { selectWsUserState } from "../../app/features/wsSelfUser/slice";
import {
  addPrivateConversation,
  selectMessagesUserId,
} from "../../app/features/conversations/slice";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { IMessageRedux } from "../../app/features/conversations/types";

export default function ChatScreen() {
  const selfUser = useStoreSelector(selectWsUserState);
  const keyboardHeight = useKeyboardHeight();

  // const insets = useSafeAreaInsets();
  const { userId } = useLocalSearchParams<{
    userId: string;
  }>();

  const messages = useStoreSelector(selectMessagesUserId(userId));
  const dispatch = useStoreDispatch();

  const sendMessage = useCallback((messages: IMessage[] = []) => {
    const msg = messages[0];

    const reduxMessage: IMessageRedux = {
      ...msg,
      createdAt: new Date(msg.createdAt).getTime(),
    };

    /**
     * we send the full message object
     */
    const dataToSend = {
      message: reduxMessage,
      to: userId, //with this property, the server will look up users online and send this data to just this user specified here instead of everybody
    };

    dispatch(addPrivateConversation(dataToSend, true));
    /**
     * We update our UI optimistically; if the message don't get broadcasted due to
     * our ws connection is closed, we could always catch this error and rollback this
     * UI update and let the user know that there is a network issue on this end.
     */
  }, []);

  // console.log(JSON.stringify({ messages, selfUser }, null, 2));
  console.log({ keyboardHeight });
  return (
    <SafeAreaView
      style={{
        flex: 1,
        // marginBottom: insets.bottom + 10
      }}
      edges={["top", "left", "right", "bottom"]}
    >
      <GiftedChat
        isUsernameVisible
        //   renderUsernameOnMessage /**This will show the usernames of the user sending the message */
        messages={messages}
        onSend={(messages) => sendMessage(messages)}
        user={{
          /**
           * Any chat that don't have thesame selfUser.userId will appear on the left side of the screen
           */
          _id: selfUser.userId,
        }}
        keyboardAvoidingViewProps={{ keyboardVerticalOffset: 200 }}
        // keyboardAvoidingViewProps={{
        //   keyboardVerticalOffset: insets.top + keyboardHeight * 0.1,
        // }}
      />
    </SafeAreaView>
  );
}
