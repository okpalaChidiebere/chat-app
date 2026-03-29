import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useStoreSelector } from "../../hooks";
import { selectUsersOnline } from "../../app/features/usersOnline/slice";

export default function FriendListScreen() {
  const usersOnline = useStoreSelector(selectUsersOnline);
  return (
    <SafeAreaView style={{ flex: 1 }} edges={["top", "left", "right"]}>
      <FlatList
        data={usersOnline}
        renderItem={({ item }) => {
          return (
            <TouchableOpacity
              onPress={() =>
                router.push({
                  pathname: `/chat`,
                  params: {
                    name: item.username,
                    userId: item.userId,
                  },
                })
              }
            >
              <View style={styles.itemContainerStyle}>
                <Image
                  style={styles.avatarImgStyle}
                  source={{ uri: item.avatar }}
                />
                <View style={styles.avatarNameViewStyle}>
                  <Text style={{ fontSize: 20 }}>{item.username}</Text>
                </View>
              </View>
            </TouchableOpacity>
          );
        }}
        keyExtractor={(item) => item.userId}
        extraData={usersOnline}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  itemContainerStyle: { flex: 1, flexDirection: "row" },
  avatarImgStyle: { width: 100, height: 100, borderRadius: 50 },
  avatarNameViewStyle: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
