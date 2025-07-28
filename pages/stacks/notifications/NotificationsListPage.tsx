import { Button, ButtonIcon, ButtonText } from "@/components/ui/button";
import { AddIcon, GlobeIcon, SettingsIcon } from "@/components/ui/icon";
import { Menu, MenuItem, MenuItemLabel } from "@/components/ui/menu";
import { Ellipsis, PaintBucket, PuzzleIcon } from "lucide-react-native";

import { ScrollView, View } from "react-native";
import React from "react";
import Container from "@/components/Container";
import { Heading } from "@/components/ui/heading";
import { HStack } from "@/components/ui/hstack";
import { Center } from "@/components/ui/center";
import { Icon } from "@/components/ui/icon";
import { Award, CreditCard } from "lucide-react-native";
import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import { notificationT } from "@/types";
import NotificationCard, {
  NotificationCardPropsT,
} from "@/components/NotificationCard";
import { Stack } from "expo-router";
export const notifications: notificationT[] = [
  {
    id: "01",
    time: new Date().toString(),
    title: "Past Question Downloaded",
    message:
      "Enim nostrud culpa magna pariatur dolore elit non. Adipisicing in quis ad pariatur cillum ex irure. Duis veniam anim ullamco veniam. Velit consectetur velit ea sit. Sint duis incididunt dolore officia sunt. Do excepteur id esse incididunt eiusmod consequat amet aliquip.",
    category: "past question",
  },
  {
    id: "02",
    time: new Date().toString(),
    title: "School Fee Payment",
    message:
      "Enim nostrud culpa magna pariatur dolore elit non. Adipisicing in quis ad pariatur cillum ex irure. Duis veniam anim ullamco veniam. Velit consectetur velit ea sit. Sint duis incididunt dolore officia sunt. Do excepteur id esse incididunt eiusmod consequat amet aliquip.",
    category: "fee payment",
  },
];
const notificationCardData: NotificationCardPropsT[] = notifications.map(
  (item) => ({
    ...item,
    icon: item.category === "past question" ? Award : CreditCard,
  })
);
const NotificationsListPage = () => {
  return (
    <>
      <ScrollView className=" flex-1">
        <Container className="gap-4" paddingY full paddingX>
          <Heading>Today</Heading>
          <Box className=" gap-4">
            {notificationCardData.map((item) => (
              <NotificationCard key={item.id} {...item} />
            ))}
          </Box>
        </Container>
      </ScrollView>
      <Stack.Screen
        options={{
          title: "Notifications",
          headerRight: () => (
            <Center>
              <Menu
                placement={"bottom left"}
                trigger={({ ...triggerProps }) => {
                  return (
                    <Button {...triggerProps} variant="link">
                      <ButtonIcon
                        className="text-typography-900"
                        as={Ellipsis}
                      />
                    </Button>
                  );
                }}
              >
                <MenuItem key="read" textValue="read">
                  <MenuItemLabel size="sm">Mark all as read</MenuItemLabel>
                </MenuItem>
                <MenuItem key="mute" textValue="mute">
                  <MenuItemLabel size="sm">
                    Mute all notifications
                  </MenuItemLabel>
                </MenuItem>
                <MenuItem key="clear" textValue="clear">
                  <MenuItemLabel size="sm">
                    Clear all notifications
                  </MenuItemLabel>
                </MenuItem>
              </Menu>
            </Center>
          ),
        }}
      />
    </>
  );
};
export default NotificationsListPage;
