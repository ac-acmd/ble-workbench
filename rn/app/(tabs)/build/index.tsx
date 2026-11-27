import { StyleSheet } from "react-native";
import { Screen } from "../../components/Screen";
import ActionBar from "../../components/build/ActionBar";

export default function Index() {
  return (
    <Screen>
      <ActionBar style={styles.actionBar} actionButtonStyle={styles.actionBarButton} buttonTitle="SCAN" />
    </Screen>
  );
}

const styles = StyleSheet.create({
  actionBar: {
    flex: 1,
  },
  actionBarButton: {
    height: 50,
    width: 150,
    backgroundColor: "blue",
  },
});