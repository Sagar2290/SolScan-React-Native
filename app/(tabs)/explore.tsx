import { ScrollView, StyleSheet, Text, View } from "react-native";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { SearchBar } from "@/components/SearchBar";

export default function Explore() {
  const [searchVal, setSearchVal] = useState("");

  return (
    <SafeAreaView style={s.safe}>
      <ScrollView style={s.scroll}>
        <Text>Explore</Text>

        <SearchBar
          value={searchVal}
          onChangeText={setSearchVal}
          placeholder="Enter wallet address..."
          onSubmitEditing={() => console.log(searchVal)}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#0D0D12",
  },
  scroll: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 16,
    backgroundColor: "#0D0D12",
  },
});
