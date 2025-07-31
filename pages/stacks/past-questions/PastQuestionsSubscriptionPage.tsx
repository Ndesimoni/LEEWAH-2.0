import { View, Text } from "react-native";
import React from "react";
import Container from "@/components/Container";
import { Box } from "@/components/ui/box";
import { HStack } from "@/components/ui/hstack";
import { Check, ChevronRight } from "lucide-react-native";
import { Icon } from "@/components/ui/icon";
import { currency } from "@/constants";
import { Heading } from "@/components/ui/heading";
import { Stack } from "expo-router";

const PastQuestionsSubscriptionPage = () => {
  return (
    <Container paddingX>
      <Box className=" bg-success-200 rounded-2xl border border-typography-200">
        <HStack className=" items-center justify-between p-4">
          <Heading size="sm">Monthly Subscription</Heading>
          <Icon as={ChevronRight} />
        </HStack>
        <Box className="p-4 bg-background-100 rounded-2xl gap-4">
          <HStack className=" items-start">
            <Heading size="xl">{currency} 1000</Heading>
            <Text>/month</Text>
          </HStack>
          <Box className=" gap-2">
            <HStack className=" items-center" space="md">
              <Icon className=" text-primary-500" as={Check} />
              <Text>Unlimited access</Text>
            </HStack>
            <HStack className=" items-center" space="md">
              <Icon className=" text-primary-500" as={Check} />
              <Text>Unlimited access</Text>
            </HStack>
            <HStack className=" items-center" space="md">
              <Icon className=" text-primary-500" as={Check} />
              <Text>Unlimited access</Text>
            </HStack>
            <HStack className=" items-center" space="md">
              <Icon className=" text-primary-500" as={Check} />
              <Text>Unlimited access</Text>
            </HStack>
          </Box>
        </Box>
      </Box>
      <Stack.Screen options={{ title: "Subscription Plan" }} />
    </Container>
  );
};

export default PastQuestionsSubscriptionPage;
