import { View } from "react-native";
import React from "react";
import Container from "@/components/Container";
import { Heading } from "@/components/ui/heading";
import { HStack } from "@/components/ui/hstack";
import { Center } from "@/components/ui/center";
import { Icon } from "@/components/ui/icon";
import { Award } from "lucide-react-native";
import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";

const NotificationsListPage = () => {
  return (
    <Container className="gap-4" paddingY full paddingX>
      <Heading>Today</Heading>
      <HStack space="md">
        <Center className=" p-2 bg-background-200 rounded-md aspect-square">
          <Icon className=" text-primary-500" as={Award} />
        </Center>
        <Box className="flex-1">
          <HStack className=" items-center justify-between">
            <Heading size="sm" className=" capitalize">
              Past question downloaded
            </Heading>
            <Text size="sm">1m ago</Text>
          </HStack>
          <Text size="md" className="text-typography-500">
            You have downloaded the past question successfully
          </Text>
        </Box>
      </HStack>
    </Container>
  );
};

export default NotificationsListPage;
