// screens/_layout.tsx
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Provider } from "react-redux";
import store from "../app/store";
import {
  AuthSessionProvider,
  useAuthSession,
} from "../context/JoinChatContext";

export default function Root() {
  return (
    <Provider store={store}>
      <AuthSessionProvider>
        <RootNavigator />
      </AuthSessionProvider>
    </Provider>
  );
}

function RootNavigator() {
  const { username, hasJoined } = useAuthSession();
  return (
    <SafeAreaProvider>
      <Stack>
        <Stack.Protected guard={!!username}>
          <Stack.Screen name="(app)" options={{ headerShown: false }} />
        </Stack.Protected>

        <Stack.Protected guard={!username}>
          <Stack.Screen
            name="join-chat"
            options={{
              // When join a chat, a pop animation feels intuitive
              animationTypeForReplace: hasJoined ? "pop" : "push",
            }}
          />
        </Stack.Protected>
      </Stack>
      <StatusBar style="auto" />
    </SafeAreaProvider>
  );
}
