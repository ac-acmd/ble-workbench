import { BleManager } from 'react-native-ble-plx';

class BluetoothManager {
    private static instance: BluetoothManager;
    private bleManager: BleManager;
    private bleDevices: any[] = [];

    private constructor() {
        this.bleManager = new BleManager();
    }

    initiateBluetoothScan = () => {
        this.bleManager.startDeviceScan(null, null, (error, device) => {
            if (error) {
                console.error("BluetoothScan.ts initiateBluetoothScan startDeviceScan error: ", error);
                return;
            }
            if (device) {
                console.log("BluetoothScan.ts initiateBluetoothScan startDeviceScan device: ", device);
                this.bleDevices.push(device);}
        });
    }
}

