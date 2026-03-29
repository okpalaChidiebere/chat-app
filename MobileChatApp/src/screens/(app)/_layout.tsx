import { Stack } from "expo-router";
import { useTheme } from "@react-navigation/native";
// screens/(app)/_layout.tsx
export default function Layout() {
  return (
    <Stack
      screenOptions={{
        headerShadowVisible: false, // for ios to remove bottom border of header in React Native
        headerTitleStyle: {
          fontWeight: "bold",
        },
        // headerBackTitleVisible: false,
      }}
    />
  );
}
