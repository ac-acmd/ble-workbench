import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
        <Tabs.Screen name="build" options={{ title: "Build", tabBarIcon: ({ focused, size }) => <Ionicons name={focused ? "hammer" : "hammer-outline"} size={size} /> }} />
    </Tabs>
  );
}