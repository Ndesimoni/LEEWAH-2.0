import { Keyboard, ScrollView, TextInput, View } from "react-native";
import React, { useEffect, useRef, useState } from "react";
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

import { Link, router, useLocalSearchParams } from "expo-router";
import { Pressable } from "@/components/ui/pressable";
import { Spinner } from "@/components/ui/spinner";
import { useAppContext } from "@/context/AppContextProvider";
import { userSchema } from "@/schemas";
import { mockImages, mockUsers } from "@/constants/mockedData";

let codeBoxs: unknown[] = new Array(6).fill("");

type codeDataT = { code: string };

const ConfirmCodePage = () => {
  const { setUser, accountType } = useAppContext();
  const [sendingCodeRequest, setSendingCodeRequests] = useState(false);
  const [code, setCode] = useState("");
  const { email } = useLocalSearchParams<{ email: string }>();

  useEffect(() => {
    if (code.length === 6) {
      submit();
      setCode("");
    }
  }, [code]);

  async function submit() {
    try {
      setSendingCodeRequests(true);
      await fakeRequest();
      setUser({
        ...userSchema.parse(mockUsers[0]),
        profilePicture:
          accountType === "parent"
            ? mockImages.parentImageUrl
            : mockImages.studentImageUrl,
      });

      router.dismissAll();
      router.replace("/tabs");
    } catch (error) {
      console.log(error);
    }
  }
  async function reSubmitCredentials() {
    setSendingCodeRequests(true);
    await fakeRequest();
    setSendingCodeRequests(false);
  }
  return (
    <SafeAreaView className="flex-1 py-4">
      <Container full className="gap-4 pb-10" paddingX>
        <Pressable
          className=" flex-1"
          onPress={(e) => {
            Keyboard.dismiss();
            e.stopPropagation();
          }}
        >
          <VStack space="md">
            <Heading size="2xl">Email Verification</Heading>
            <Text>Enter the OTP that was sent to {email}.</Text>
            <View className=" relative py-16">
              <HStack space="md" className=" justify-center">
                {codeBoxs.map((item, index) => (
                  <Box
                    key={index}
                    className=" w-12 h-14 border rounded-md flex items-center justify-center"
                  >
                    {code.length === index && !code[index] ? (
                      <Divider orientation="vertical" className="h-2/3" />
                    ) : (
                      <Heading className=" leading-none">
                        {code[index] ?? ""}
                      </Heading>
                    )}
                  </Box>
                ))}
              </HStack>
              <Box className=" absolute inset-0 ">
                <TextInput
                  className=" h-full bg-transparent focus:outline-none focus:border-0 border-0 outline-none text-transparent cursor-none"
                  value={code}
                  onChangeText={(text) => {
                    !sendingCodeRequest && setCode(text);
                  }}
                  cursorColor={"transparent"}
                  selectionColor={"transparent"}
                  style={{
                    color: "transparent",
                  }}
                  keyboardType="number-pad"
                />
              </Box>
            </View>
          </VStack>
          {sendingCodeRequest ? (
            <Spinner />
          ) : (
            <HStack className="justify-center items-center pt-20" space="md">
              <Text size="sm">I didn't get the email.</Text>
              <Button size="sm" variant="link" onPress={reSubmitCredentials}>
                <ButtonText>Resend Code</ButtonText>
                <ButtonIcon as={RotateCcw} />
              </Button>
            </HStack>
          )}
        </Pressable>
      </Container>
    </SafeAreaView>
  );
};
export default ConfirmCodePage;
