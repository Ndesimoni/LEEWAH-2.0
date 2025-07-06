import { ScrollView, View } from "react-native";
import React, { useRef, useState } from "react";
import Container from "@/components/Container";
import { SafeAreaView } from "react-native-safe-area-context";
import { VStack } from "@/components/ui/vstack";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { HStack } from "@/components/ui/hstack";
import { Button, ButtonIcon, ButtonText } from "@/components/ui/button";
import Google from "@/assets/images/google.svg";
import Apple from "@/assets/images/apple.svg";
import Input from "@/components/Input";
import { useForm } from "react-hook-form";
import { Divider } from "@/components/ui/divider";
import { Eye, EyeOff, RotateCcw } from "lucide-react-native";
import { Box } from "@/components/ui/box";
import { fakeRequest, handleSubmitErrorHandler } from "@/utils";

import { Link, useLocalSearchParams } from "expo-router";

type codeDataT = { code: string };

const ConfirmCodePage = () => {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [sendingCodeRequest, setSendingCodeRequests] = useState(false);
  const { email } = useLocalSearchParams<{ email: string }>();

  const { control, watch } = useForm<codeDataT>();
  const code = watch("code");
  function togglePasswordVisibility() {
    setPasswordVisible(!passwordVisible);
  }
  async function submit(data: codeDataT) {
    await fakeRequest();
  }
  async function reSubmitCredentials() {
    setSendingCodeRequests(true);
    await fakeRequest();
    setSendingCodeRequests(false);
  }
  return (
    <SafeAreaView className="flex-1">
      <Container full className="gap-4 pb-10" paddingX>
        <VStack space="md">
          <Heading size="2xl">Welcome Back!</Heading>
          {/* <Text>Enter your details to get started</Text> */}
          <View className=" relative">
            <HStack space="md" className=" justify-center">
              <Box className=" w-12 h-12 border rounded-md"></Box>
              <Box className=" w-12 h-12 border rounded-md"></Box>
              <Box className=" w-12 h-12 border rounded-md"></Box>
              <Box className=" w-12 h-12 border rounded-md"></Box>
              <Box className=" w-12 h-12 border rounded-md"></Box>
              <Box className=" w-12 h-12 border rounded-md"></Box>
            </HStack>
            <Box className=" absolute w-full h-full ">
              <Input
                className=" bg-transparent text-transparent border-transparent"
                control={control}
                name="code"
                type={{
                  inputType: "text",
                }}
              />
            </Box>
          </View>
        </VStack>

        <HStack className="justify-center items-center pt-20" space="md">
          <Text size="sm">I didn't get the email.</Text>
          <Button size="sm" variant="link">
            <ButtonText>Resend Code</ButtonText>
            <ButtonIcon as={RotateCcw} />
          </Button>
        </HStack>
      </Container>
    </SafeAreaView>
  );
};
export default ConfirmCodePage;
