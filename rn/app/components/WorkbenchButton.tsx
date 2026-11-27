import { StyleProp, Text, TouchableOpacity, ViewStyle } from "react-native";
import { StyleSheet } from "react-native";

interface WorkBenchButtonProps {
  onPress?: () => void;
  title?: string;
  style?: StyleProp<ViewStyle>;
}

export default function WorkbenchButton({ onPress, title, style }: WorkBenchButtonProps) {
  return (
    <TouchableOpacity style={[styles.button, style]} onPress={onPress}>
      <Text style={styles.buttonText}>{title || "Press me"}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 50,
    width: 150,
    backgroundColor: "blue",
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontSize: 16,
  },
});