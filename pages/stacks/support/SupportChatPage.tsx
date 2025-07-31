import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
  View,
} from "react-native";
import React from "react";
import Container from "@/components/Container";
import { HStack } from "@/components/ui/hstack";
import { Text } from "@/components/ui/text";
import { Box } from "@/components/ui/box";
import { useForm } from "react-hook-form";
import Input from "@/components/Input";
import { Center } from "@/components/ui/center";
import { Icon } from "@/components/ui/icon";
import { Button, ButtonIcon } from "@/components/ui/button";
import { Send } from "lucide-react-native";
import { Stack } from "expo-router";

const SupportChatPage = () => {
  const { control } = useForm();
  return (
    <>
      <KeyboardAvoidingView
        behavior="padding"
        keyboardVerticalOffset={Platform.OS === "android" ? 80 : 0}
        className="flex-1 px-5"
      >
        <FlatList
          className="flex-1"
          data={["", ""]}
          renderItem={() => (
            <HStack className={`justify-start`}>
              <Box className="w-2/3">
                <Box className="px-4 py-2">
                  <Box className=" p-2 bg-success-50/80 rounded-lg">
                    <Text>
                      Welcome to LEEWAH, Thank you for reaching out to us today.
                      How can I be of support to you?
                    </Text>
                  </Box>
                </Box>
                <HStack className={`justify-start`}>
                  <Text>12:30 pm</Text>
                </HStack>
              </Box>
            </HStack>
          )}
          showsVerticalScrollIndicator={false}
        />
        <HStack space="md" className="py-10">
          <Box className=" flex-1">
            <Input
              control={control}
              name="message"
              type={{ inputType: "text", placeholder: "Type a message" }}
              className="border-primary-500 rounded-2xl"
            />
          </Box>
          <TouchableOpacity className="  items-center justify-center  bg-primary-500 rounded-2xl w-12 aspect-square">
            <Icon className=" text-typography-50" as={Send} />
          </TouchableOpacity>
        </HStack>
      </KeyboardAvoidingView>
      <Stack.Screen options={{ title: "Chat with us" }} />
    </>
  );
};

export default SupportChatPage;
