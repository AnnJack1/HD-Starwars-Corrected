import { Tabs } from "expo-router";
import React from "react";

export default function Layout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: {
          backgroundColor: "#0d0d0d",
        },
        headerTitleStyle: {
          color: "#FFE81F",
          fontWeight: "bold",
        },
        headerTintColor: "#FFE81F",
        headerShadowVisible: false,
        tabBarStyle: {
          backgroundColor: "#0d0d0d",
          borderTopColor: "#1f1f1f",
        },
        tabBarActiveTintColor: "#FFE81F",
        tabBarInactiveTintColor: "#888",
      }}
    >
      <Tabs.Screen name="films" options={{ title: "Films" }} />
      <Tabs.Screen name="planets" options={{ title: "Planets" }} />
      <Tabs.Screen name="spaceships" options={{ title: "Spaceships" }} />
    </Tabs>
  );
}