import { PermissionsAndroid, Platform } from 'react-native';
import { BleManager } from 'react-native-ble-plx';

export interface BluetoothServiceDelegate {
    onScanStarted: () => void;
    onScanStopped: () => void;
    onDeviceDiscovered: (deviceId: string) => void;
    onConnectionStateChange: (isConnected: boolean) => void;
    onError: (type: BluetoothErrorType, error: Error) => void;
}

export enum BluetoothErrorType {
    SCAN_FAILED = "SCAN_FAILED",
    CONNECTION_FAILED = "CONNECTION_FAILED",
    UNKNOWN_ERROR = "UNKNOWN_ERROR"
};

class BluetoothManager {
    public delegate?: BluetoothServiceDelegate;

    private static instance: BluetoothManager;
    private bleManager: BleManager;
    private bleDevices: any[] = [];
    private bleConnectedDevice: any = null;

    // MARK: - Singleton Instance

    public static getInstance(): BluetoothManager {
        if (!BluetoothManager.instance) {
            BluetoothManager.instance = new BluetoothManager();
        }
        return BluetoothManager.instance;
    }

    // MARK: - Public Methods

    public getBleDevices(): any[] {
        return this.bleDevices;
    }

    requestBluetoothPermission = async () => {
        if (Platform.OS === 'ios') {
            return true
        }
        if (Platform.OS === 'android' && PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION) {
            const apiLevel = parseInt(Platform.Version.toString(), 10)

            if (apiLevel < 31) {
                const granted = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION)
                return granted === PermissionsAndroid.RESULTS.GRANTED
            }
            if (PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN && PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT) {
                const result = await PermissionsAndroid.requestMultiple([
                    PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN,
                    PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT,
                    PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
                ])

                return (
                    result['android.permission.BLUETOOTH_CONNECT'] === PermissionsAndroid.RESULTS.GRANTED &&
                    result['android.permission.BLUETOOTH_SCAN'] === PermissionsAndroid.RESULTS.GRANTED &&
                    result['android.permission.ACCESS_FINE_LOCATION'] === PermissionsAndroid.RESULTS.GRANTED
                )
            }
        }

        console.log("BluetoothManager.ts requestBluetoothPermission: Bluetooth permission not granted or not supported on this platform.");

        return false
    }

    public initiateBluetoothScan = () => {
        console.log("BluetoothScan.ts initiateBluetoothScan called");
        this.bleManager.startDeviceScan(null, null, (error, device) => {
            if (this.delegate) this.delegate.onScanStarted();
            console.log("BluetoothScan.ts initiateBluetoothScan startDeviceScan called");
            if (error) {
                console.error("BluetoothScan.ts initiateBluetoothScan startDeviceScan error: ", error);
                if (this.delegate) {
                    this.delegate.onError(BluetoothErrorType.SCAN_FAILED, error);
                    this.bleManager.stopDeviceScan();
                }
                return;
            }
            if (device) {
                console.log("BluetoothScan.ts initiateBluetoothScan startDeviceScan device: ", device);
                this.bleDevices.push(device);
                if (this.delegate) this.delegate.onDeviceDiscovered(device.id);
            }
        });
        setTimeout(this.handleScanTimeout,10000);

    }

    public connectToDevice = (deviceId: string) => {
        console.log("BluetoothScan.ts connectToDevice called with deviceId: ", deviceId);
        this.bleManager.connectToDevice(deviceId)
            .then(device => {
                console.log("BluetoothScan.ts connectToDevice successful: ", device);
                this.bleConnectedDevice = device;
                if (this.delegate) this.delegate.onConnectionStateChange(true);
            })
            .catch(error => {
                if (this.delegate) this.delegate.onError(BluetoothErrorType.CONNECTION_FAILED, error);
                console.error("BluetoothScan.ts connectToDevice error: ", error);
            });
    }

    // MARK: - Private Methods

    private constructor() {
        this.bleManager = new BleManager();
    }

    private handleScanTimeout = () => {
        if (this.bleDevices.length <= 0) {
            this.bleManager.stopDeviceScan();
            if (this.delegate) {
                this.delegate.onError(BluetoothErrorType.SCAN_FAILED, new Error("No devices found during scan."));
                this.delegate.onScanStopped();
            }
        console.log("BluetoothScan.ts initiateBluetoothScan scan stopped due to no devices found");
        }
    }
}

export default BluetoothManager;

