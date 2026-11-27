import { Tabs } from "expo-router";

export default function TabLayout() {
  return (
    <Tabs>
        <Tabs.Screen name="build" options={{ title: "Build" }} />
    </Tabs>
  );
}