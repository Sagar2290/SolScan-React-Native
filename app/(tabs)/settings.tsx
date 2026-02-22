import Button from "@/components/Button";
import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SettingsScreen() {
  const router = useRouter();
  return (
    <SafeAreaView>
      <Text>Settings</Text>
      <TouchableOpacity
        style={s.container}
        onPress={() => {
          router.push("orders");
        }}
      >
        <Text style={s.innerText}>My Orders</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container: {
    backgroundColor: "#14F195",
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: "center",
    marginTop: 24,
  },
  innerText: {
    color: "#000000",
    fontSize: 18,
    fontWeight: "600",
  },
});
