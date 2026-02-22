import React from "react";
import {
  StyleSheet,
  TextInput,
  View,
  ViewStyle,
  TextStyle,
  TextInputProps,
} from "react-native";

type SearchBarProps = {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  containerStyle?: ViewStyle;
  inputStyle?: TextStyle;
} & TextInputProps;

export function SearchBar({
  value,
  onChangeText,
  placeholder = "Search...",
  containerStyle,
  inputStyle,
  ...rest
}: SearchBarProps) {
  return (
    <View style={[s.inputContainer, containerStyle]}>
      <TextInput
        style={[s.input, inputStyle]}
        placeholder={placeholder}
        placeholderTextColor="#6B7280"
        value={value}
        onChangeText={onChangeText}
        autoCapitalize="none"
        autoCorrect={false}
        {...rest}
      />
    </View>
  );
}

const s = StyleSheet.create({
  inputContainer: {
    backgroundColor: "#16161D",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#2A2A35",
    paddingHorizontal: 16,
    paddingVertical: 4,
  },
  input: {
    color: "#FFFFFF",
    fontSize: 15,
    paddingVertical: 14,
    fontWeight: "400",
  },
});
