import { useCallback, useState } from "react";
import { router, Stack } from "expo-router";
import {
  Button,
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuthSession } from "../context/JoinChatContext";
import { useStoreDispatch } from "../hooks";
import { joinChat } from "../app/features/chats/actions";

export default function JoinScreen() {
  const [username, setUsername] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const dispatch = useStoreDispatch();
  const { joinChat: handleJoinChat } = useAuthSession();

  const handleOutsidePress = useCallback(() => {
    if (isFocused) {
      Keyboard.dismiss();
    }
  }, [isFocused]);

  return (
    <Pressable style={{ flex: 1 }} onPress={handleOutsidePress}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <SafeAreaView
          style={{ flex: 1, alignItems: "center", justifyContent: "center" }}
          edges={["bottom"]}
        >
          <Stack.Screen options={{ title: "ChatApp", headerShown: false }} />
          <View style={{ flex: 1 }}>
            {/* Image section */}
            <Image
              resizeMode="contain"
              style={{ flex: 1 }}
              source={require("../assets/chat-icon.png")}
            />

            {/* Input section */}
            <View style={{ padding: 20 }}>
              <TextInput
                onChangeText={setUsername}
                value={username}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                style={{
                  fontSize: 20,
                  textAlign: "center",
                  marginBottom: 20,
                }}
                placeholder="Enter username"
              />

              <Button
                title="Join Chat"
                onPress={() => {
                  if (username !== "") {
                    dispatch(joinChat(username));
                    handleJoinChat(username);
                    router.replace("/");
                  }
                }}
              />
            </View>
          </View>
        </SafeAreaView>
      </KeyboardAvoidingView>
    </Pressable>
  );
}
