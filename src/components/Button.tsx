import {
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
  TextStyle,
  StyleProp,
} from "react-native";
import React from "react";

type SearchBarProps = {
  //   containerStyle?: StyleProp;
  textStyle?: TextStyle;
} & TouchableOpacityProps;

export default function Button({
  style,
  textStyle,
  //   containerStyle,
  children,
  ...rest
}: SearchBarProps) {
  return (
    <TouchableOpacity style={s.container} {...rest} >
      <Text style={[s.innerText, textStyle]}>{children}</Text>
    </TouchableOpacity>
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
