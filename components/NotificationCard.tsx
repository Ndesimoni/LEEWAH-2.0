import { View } from "react-native";
import React from "react";
import { HStack } from "./ui/hstack";
import { Center } from "./ui/center";
import { Icon } from "./ui/icon";
import { Box } from "./ui/box";
import { Heading } from "./ui/heading";
import { Text } from "./ui/text";
import { notificationT } from "@/types";
import { LucideIcon } from "lucide-react-native";

export type NotificationCardPropsT = notificationT & { icon: LucideIcon };
const NotificationCard = (props: NotificationCardPropsT) => {
  return (
    <HStack space="md" className="items-center">
      <Box>
        <Center className=" p-2 bg-primary-50 rounded-md aspect-square ">
          <Icon className=" text-primary-500" as={props.icon} />
        </Center>
      </Box>
      <Box className="flex-1">
        <HStack className=" items-center justify-between">
          <Heading size="xs" className=" capitalize">
            {props.title}
          </Heading>
          <Text size="sm">1m ago</Text>
        </HStack>
        <Text size="sm" className="text-typography-500" numberOfLines={2}>
          {props.message}
        </Text>
      </Box>
    </HStack>
  );
};

export default NotificationCard;
