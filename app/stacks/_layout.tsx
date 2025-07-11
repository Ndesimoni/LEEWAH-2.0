import React from "react";
import { router, Stack } from "expo-router";
import { Pressable } from "react-native";
import { Icon } from "@/components/ui/icon";
import { ChevronLeft } from "lucide-react-native";

const _layout = () => {
  return (
    <Stack
      screenOptions={{
        headerLeft: () => (
          <Pressable
            className=" p-2"
            onPress={() => {
              router.back();
            }}
          >
            <Icon as={ChevronLeft} />
          </Pressable>
        ),
      }}
    />
  );
};

export default _layout;
