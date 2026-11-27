import {StyleProp, ViewStyle } from "react-native";
import { Edge, SafeAreaView } from "react-native-safe-area-context";

interface ScreenProps {
    children: React.ReactNode;
    edges?: Edge[];
    style?: StyleProp<ViewStyle>;
}

export function Screen({ children, edges = ["top", "left", "right"], style }: ScreenProps) {
    return (
        <SafeAreaView edges={edges} style={[style, { flex: 1, padding: 16 }]}>
            {children}
        </SafeAreaView>
    );
}