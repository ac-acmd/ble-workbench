import { StyleSheet } from "react-native";
import { Screen } from "../../components/Screen";
import ActionBar from "../../components/build/ActionBar";
import BluetoothManager from "../../bluetooth/BluetoothManager";

const onActionBarButtonPress = () => {
  console.log("ActionBar button pressed");
  BluetoothManager.getInstance().requestBluetoothPermission().then((granted) => {
    if (granted) {
      console.log("Bluetooth permission granted");
      BluetoothManager.getInstance().initiateBluetoothScan();
    } else {
      console.log("Bluetooth permission denied");
    }
  });
};

export default function Index() {
  return (
    <Screen>
      <ActionBar style={styles.actionBar} actionButtonStyle={styles.actionBarButton} buttonTitle="SCAN" onPress={onActionBarButtonPress} />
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