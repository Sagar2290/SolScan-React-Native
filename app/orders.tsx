import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Orders() {
  const router = useRouter();

  return (
    <SafeAreaView>
      <View>
        <Text>Orders</Text>

        <TouchableOpacity
          style={s.container}
          onPress={() => {
            router.back();
          }}
        >
          <Text style={s.innerText}>Go Back</Text>
        </TouchableOpacity>
      </View>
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
