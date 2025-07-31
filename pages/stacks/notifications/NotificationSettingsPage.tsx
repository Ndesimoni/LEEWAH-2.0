import colors from "tailwindcss/colors";

import { View } from "react-native";
import React, { useState } from "react";
import Container from "@/components/Container";
import { Heading } from "@/components/ui/heading";
import { Box } from "@/components/ui/box";
import { HStack } from "@/components/ui/hstack";
import { Text } from "@/components/ui/text";
import { Switch } from "@/components/ui/switch";
import { notificationsTypesT } from "@/types";
import { notificationsTypes } from "@/constants";
import { Stack } from "expo-router";

const NotificationSettingsPage = () => {
  const [activeNotifications, setActiveNotifications] = useState<
    notificationsTypesT[]
  >([...notificationsTypes]);

  function toggle(value: notificationsTypesT) {
    setActiveNotifications((prev) => {
      if (prev.includes(value)) {
        return prev.filter((item) => item !== value);
      }
      prev.push(value);
      return [...prev];
    });
  }
  return (
    <Container full paddingX paddingY>
      <Heading size="sm" className=" capitalize text-typography-700 py-2">
        Security Alerts
      </Heading>
      <Box className=" gap-4">
        <HStack className=" items-center justify-center" space="md">
          <Box className=" flex-1">
            <Text>Notify me whenever there is an unsual activity.</Text>
          </Box>
          <Switch
            trackColor={{
              false: colors.gray[300],
              true: colors.blue[700],
            }}
            size={"md"}
            value={activeNotifications.includes("unusual activity")}
            onValueChange={() => {
              toggle("unusual activity");
            }}
          />
        </HStack>
        <HStack className=" items-center justify-center" space="md">
          <Box className=" flex-1">
            <Text>Notify me when a new mobile is used to sign in.</Text>
          </Box>
          <Switch
            trackColor={{
              false: colors.gray[300],
              true: colors.blue[700],
            }}
            size={"md"}
            value={activeNotifications.includes("unusual activity")}
            onValueChange={(e) => {
              toggle("unusual activity");
            }}
          />
        </HStack>
      </Box>
      <Box className=" py-4"></Box>
      <Heading size="sm" className=" capitalize text-typography-700 py-2">
        News
      </Heading>
      <Box className=" gap-4">
        <HStack className=" items-center justify-center" space="md">
          <Box className=" flex-1">
            <Text>Notify me about sales and latest news</Text>
          </Box>
          <Switch
            trackColor={{
              false: colors.gray[300],
              true: colors.blue[700],
            }}
            size={"md"}
            value={activeNotifications.includes("news")}
            onValueChange={() => {
              toggle("news");
            }}
          />
        </HStack>
        <HStack className=" items-center justify-center" space="md">
          <Box className=" flex-1">
            <Text>Notify me about new features and updates</Text>
          </Box>
          <Switch
            trackColor={{
              false: colors.gray[300],
              true: colors.blue[700],
            }}
            size={"md"}
            value={activeNotifications.includes("new features")}
            onValueChange={(e) => {
              toggle("new features");
            }}
          />
        </HStack>
      </Box>
      <Stack.Screen options={{ title: "Notification setting" }} />
    </Container>
  );
};
export default NotificationSettingsPage;
