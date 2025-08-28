import { View, Text } from "react-native";
import React, { useEffect } from "react";
import { router, Tabs } from "expo-router";
import { Icon } from "@/components/ui/icon";
import { Home, LayoutDashboard, UserRound, Wallet } from "lucide-react-native";
import { grantCameraPermission } from "@/utils";
import DocumentVerificationProvider from "@/components/context/DocumentVerificationProvider";
import { Box } from "@/components/ui/box";
import { useAppContext } from "@/context/AppContextProvider";

const _layout = () => {
  useEffect(() => {
    grantCameraPermission();
  }, []);

  const { user } = useAppContext();
  useEffect(() => {
    if (!user) {
      router.back();
    }
  }, []);

  return (
    <>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: "#1957B4",
          headerShadowVisible: true,
          animation: "shift",
          headerBackground() {
            return <Box className="w-full h-full bg-background-100"></Box>;
          },
          tabBarBackground() {
            return <Box className="w-full h-full bg-background-100"></Box>;
          },
          headerLeftContainerStyle: { display: "none" },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Home",
            tabBarIcon: ({ focused }) => {
              return (
                <Icon
                  className={`${
                    focused && " text-primary-500 fill-primary-500"
                  }`}
                  as={Home}
                />
              );
            },
            headerShown: false,
          }}
        />
        <Tabs.Screen
          name="wallet"
          options={{
            title: "Wallet",
            tabBarIcon: ({ focused }) => {
              return (
                <Icon
                  className={`${
                    focused && " text-primary-500 fill-primary-500"
                  }`}
                  as={Wallet}
                />
              );
            },
          }}
        />
        <Tabs.Screen
          name="dashboard"
          options={{
            title: "Dashboard",
            tabBarIcon: ({ focused }) => {
              return (
                <Icon
                  className={`${
                    focused && " text-primary-500 fill-primary-500"
                  }`}
                  as={LayoutDashboard}
                />
              );
            },
          }}
        />
        <Tabs.Screen
          name="account"
          options={{
            title: "Account",
            tabBarIcon: ({ focused }) => {
              return (
                <Icon
                  className={`${
                    focused && " text-primary-500 fill-primary-500"
                  }`}
                  as={UserRound}
                />
              );
            },
          }}
        />
      </Tabs>
    </>
  );
};

export default _layout;
