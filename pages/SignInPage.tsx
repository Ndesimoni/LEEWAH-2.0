import { ScrollView } from "react-native";
import React, { useEffect, useState } from "react";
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
import { ButtonWithSubmit } from "@/components/hoc/ButtonWithSubmit";
import { socialSignInOptionsT } from "@/types";
import { Link, router } from "expo-router";
import { userSchema } from "@/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { getFromAsyncStore, saveToAsyncStore } from "@/utils/asyncStore";

const signInSchema = userSchema.pick({
  email: true,
  password: true,
});
type signInDataT = z.infer<typeof signInSchema>;

const SignInPage = () => {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [socialSignInOption, setSocialSignInOptions] =
    useState<socialSignInOptionsT>();
  const {
    control,
    formState: { errors, isSubmitting },
    handleSubmit,
    watch,
  } = useForm({ resolver: zodResolver(signInSchema) });
  const email = watch("email");
  const password = watch("password");

  useEffect(() => {
    getFromAsyncStore("onboardedAt").then((res) => {
      !res && saveToAsyncStore("onboardedAt", new Date().toString());
    });
  }, []);

  function togglePasswordVisibility() {
    setPasswordVisible(!passwordVisible);
  }
  async function submit(data: signInDataT) {
    await fakeRequest();
    router.push({ pathname: "/verify-code", params: { email } });
  }
  async function getSocialAuth(socialOption: socialSignInOptionsT) {
    setSocialSignInOptions(socialOption);
    await fakeRequest();
    setSocialSignInOptions(undefined);
  }
  return (
    <SafeAreaView className="flex-1 py-4">
      <Container full className="justify-between pb-10" paddingX>
        <VStack space="md" className="flex-1 py-4">
          <Heading size="2xl">Welcome Back!</Heading>
          {/* <Text>Enter your details to get started</Text> */}
          <ScrollView showsVerticalScrollIndicator={false}>
            <VStack space="xl">
              <Input
                control={control}
                name="email"
                label="Email address"
                type={{
                  inputType: "text",
                  placeholder: "Email address",
                }}
                errors={errors}
              />
              <Box>
                <Input
                  control={control}
                  name="password"
                  label="Password"
                  type={{
                    inputType: "text",
                    placeholder: "Choose a password",
                    rightIcon: !passwordVisible ? Eye : EyeOff,
                    rightIconOnpress: togglePasswordVisibility,
                    secureTextEntry: !passwordVisible,
                  }}
                  errors={errors}
                />
                <HStack space="sm" className=" items-center justify-between">
                  <Text size="xs">I can't remember my password</Text>
                  <Link href="/">
                    <Button size="sm" variant="link">
                      <ButtonText>Reset password</ButtonText>
                      <ButtonIcon as={RotateCcw} />
                    </Button>
                  </Link>
                </HStack>
              </Box>
              <Box className="py-4">
                <ButtonWithSubmit
                  isSubmitting={isSubmitting}
                  isDisabled={!(email && password)}
                  size="xl"
                  className=" rounded-2xl"
                  onPress={handleSubmit(submit, handleSubmitErrorHandler)}
                >
                  <ButtonText> Sign In</ButtonText>
                </ButtonWithSubmit>
              </Box>
            </VStack>
            <HStack className="py-10 items-stretch">
              <Box className="flex-1 flex justify-center">
                <Divider />
              </Box>
              <Box className=" px-2">
                <Text>Or</Text>
              </Box>

              <Box className="flex-1 flex justify-center">
                <Divider />
              </Box>
            </HStack>
            <VStack space="lg">
              <ButtonWithSubmit
                className=" bg-background-100 border border-background-300"
                isSubmitting={socialSignInOption === "google"}
                onPress={() => {
                  getSocialAuth("google");
                }}
              >
                <Google />
                <ButtonText className=" text-typography-900 ">
                  Continue with Google
                </ButtonText>
              </ButtonWithSubmit>
              <ButtonWithSubmit
                className=" bg-background-100 border border-background-300"
                isSubmitting={socialSignInOption === "apple"}
                onPress={() => {
                  getSocialAuth("apple");
                }}
              >
                <Apple />
                <ButtonText className=" text-typography-900">
                  Continue with Apple
                </ButtonText>
              </ButtonWithSubmit>
            </VStack>
          </ScrollView>
        </VStack>

        <HStack className="justify-center" space="md">
          <Text>Don't have an account?</Text>
          <Link href="/signup">
            <Text className=" text-primary-500 font-bold">Sign Up</Text>
          </Link>
        </HStack>
      </Container>
    </SafeAreaView>
  );
};
export default SignInPage;
