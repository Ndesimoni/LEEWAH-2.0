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
import AIFace from "@/assets/images/Finder-1.svg";
import { Icon } from "@/components/ui/icon";
import { Button, ButtonIcon, ButtonText } from "@/components/ui/button";
import {
  Send,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
  WandSparkles,
} from "lucide-react-native";
import { Stack } from "expo-router";

const AIChatPage = () => {
  const { control } = useForm();
  return (
    <>
      <KeyboardAvoidingView
        behavior="padding"
        keyboardVerticalOffset={Platform.OS === "android" ? 80 : 0}
        className="flex-1 p-5"
      >
        <FlatList
          className="flex-1"
          data={["", ""]}
          renderItem={() => (
            <>
              <Box className=" p-2 rounded-lg border border-typography-200">
                <HStack className=" items-center justify-between">
                  <Text bold>Question</Text>
                  <HStack className=" items-center">
                    <Button size="sm" variant="link">
                      <ButtonText>Edit Question</ButtonText>
                      <ButtonIcon as={WandSparkles} />
                    </Button>
                  </HStack>
                </HStack>
                <Text>What is the value of 7+8x27 + 8 \times 27+8x2?</Text>
              </Box>

              <Box className=" p-2 bg-success-0 rounded-lg gap-2">
                <HStack space="lg" className=" items-center">
                  <Icon as={AIFace} />
                  <Text bold>Leewah AI</Text>
                </HStack>
                <Text>
                  Qui ipsum cupidatat minim amet cillum irure exercitation irure
                  anim. Ipsum non sunt ut dolore ut minim tempor minim cillum
                  commodo ea duis qui aute. Sunt adipisicing officia duis
                  nostrud sint ex nisi velit voluptate. Aliqua labore voluptate
                  officia nostrud ullamco laboris culpa duis est non nostrud.
                  Enim reprehenderit cupidatat labore occaecat magna cupidatat
                  occaecat.
                </Text>
                <HStack className=" items-center justify-end" space="xl">
                  <Button variant="link" size="lg">
                    <ButtonIcon
                      className=" text-typography-900"
                      as={ThumbsUp}
                    />
                  </Button>
                  <Button variant="link" size="lg">
                    <ButtonIcon
                      className=" text-typography-900"
                      as={ThumbsDown}
                    />
                  </Button>
                </HStack>
              </Box>
            </>
          )}
        />
        <HStack space="md" className="py-10">
          <Box className=" flex-1">
            <Input
              control={control}
              name="message"
              type={{
                inputType: "text",
                placeholder: "Ask Leewah anything",
                leftIcon: Sparkles,
              }}
              className="border-primary-500 rounded-2xl"
            />
          </Box>
          <TouchableOpacity className="  items-center justify-center  bg-primary-500 rounded-2xl w-12 aspect-square">
            <Icon className=" text-typography-50" as={Send} />
          </TouchableOpacity>
        </HStack>
      </KeyboardAvoidingView>
      <Stack.Screen options={{ title: "Leewah Smart Learning AI" }} />
    </>
  );
};

export default AIChatPage;
