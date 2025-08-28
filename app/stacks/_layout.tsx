import React from "react";
import { router, Stack } from "expo-router";
import { Pressable } from "react-native";
import { Icon } from "@/components/ui/icon";
import { ChevronLeft } from "lucide-react-native";
import { Box } from "@/components/ui/box";

export const StackBackButton = ({
  onPress = () => {
    router.back();
  },
}: {
  onPress?: () => void;
}) => (
  <Pressable className=" p-2" onPress={onPress}>
    <Icon as={ChevronLeft} />
  </Pressable>
);

const _layout = () => {
  return (
    <Stack
      screenOptions={{
        headerLeft: () => <StackBackButton />,
        headerBackground() {
          return <Box className="w-full h-full bg-background-100"></Box>;
        },
        headerShadowVisible: true,
      }}
    />
  );
};

export default _layout;
