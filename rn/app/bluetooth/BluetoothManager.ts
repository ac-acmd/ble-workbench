import { BleManager } from 'react-native-ble-plx';

class BluetoothManager {
    private static instance: BluetoothManager;
    private bleManager: BleManager;
    private bleDevices: any[] = [];

    private constructor() {
        this.bleManager = new BleManager();
    }

    public static getInstance(): BluetoothManager {
        if (!BluetoothManager.instance) {
            BluetoothManager.instance = new BluetoothManager();
        }
        return BluetoothManager.instance;
    }

    public getBleDevices(): any[] {
        return this.bleDevices;
    }

    initiateBluetoothScan = () => {
        console.log("BluetoothScan.ts initiateBluetoothScan called");
        this.bleManager.startDeviceScan(null, null, (error, device) => {
            console.log("BluetoothScan.ts initiateBluetoothScan startDeviceScan called");
            if (error) {
                console.error("BluetoothScan.ts initiateBluetoothScan startDeviceScan error: ", error);
                return;
            }
            if (device) {
                console.log("BluetoothScan.ts initiateBluetoothScan startDeviceScan device: ", device);
                this.bleDevices.push(device);
            }
        });
    }
}

export default BluetoothManager;

