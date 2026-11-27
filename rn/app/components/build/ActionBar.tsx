import { StyleProp, View, ViewStyle } from "react-native";
import { Screen } from "../Screen";
import { StyleSheet } from "react-native";
import WorkbenchButton from "../WorkbenchButton";

interface ActionBarProps {
    style?: StyleProp<ViewStyle>;
    actionButtonStyle?: StyleProp<ViewStyle>;
    buttonTitle?: string;
    onPress?: () => void;
}

export default function ActionBar( { style, actionButtonStyle, buttonTitle, onPress }: ActionBarProps) {
  return (
    <View style={[styles.actionBar, style]}>
      <WorkbenchButton style={actionButtonStyle} title={buttonTitle || "SCAN"} onPress={onPress} />
    </View>
  );
}

const styles = StyleSheet.create({
  actionBar: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "flex-end",
  },
});