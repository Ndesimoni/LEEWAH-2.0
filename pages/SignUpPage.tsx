import { ScrollView } from "react-native";
import React, { useEffect, useState } from "react";
import Container from "@/components/Container";
import { SafeAreaView } from "react-native-safe-area-context";
import { VStack } from "@/components/ui/vstack";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { HStack } from "@/components/ui/hstack";
import { ButtonText } from "@/components/ui/button";
import Google from "@/assets/images/google.svg";
import Apple from "@/assets/images/apple.svg";
import Input from "@/components/Input";
import { useForm } from "react-hook-form";
import { Divider } from "@/components/ui/divider";
import { Eye, EyeOff } from "lucide-react-native";
import { Box } from "@/components/ui/box";
import { fakeRequest, handleSubmitErrorHandler } from "@/utils";
import { ButtonWithSubmit } from "@/components/hoc/ButtonWithSubmit";
import { socialSignInOptionsT } from "@/types";
import { Link, router } from "expo-router";
import { zodResolver } from "@hookform/resolvers/zod";
import { userSchema } from "@/schemas";
import { z } from "zod";
import { mockUsers } from "@/constants/mockedData";
import { getFromAsyncStore, saveToAsyncStore } from "@/utils/asyncStore";

const signUpSchema = userSchema.pick({
  name: true,
  email: true,
  password: true,
});
type signUpDataT = z.infer<typeof signUpSchema>;

const SignUpPage = () => {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [socialSignInOption, setSocialSignInOptions] =
    useState<socialSignInOptionsT>();
  const {
    control,
    formState: { errors, isSubmitting },
    handleSubmit,
    watch,
  } = useForm({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      name: "John Doe",
      email: "johndoe@gmail.com",
      password: "12345678",
    },
  });
  const email = watch("email");
  const name = watch("name");
  const password = watch("password");

  useEffect(() => {
    getFromAsyncStore("onboardedAt").then((res) => {
      !res && saveToAsyncStore("onboardedAt", new Date().toString());
    });
  }, []);

  function togglePasswordVisibility() {
    setPasswordVisible(!passwordVisible);
  }
  async function submit(data: signUpDataT) {
    mockUsers[0] = { ...mockUsers[0], ...data };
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
        <VStack space="md">
          <Heading size="2xl">Welcome Onboard!</Heading>
          <Text>Enter your details to get started</Text>
        </VStack>
        <ScrollView showsVerticalScrollIndicator={false} className="py-2">
          <VStack space="xl">
            <Input
              control={control}
              name="name"
              label="Full name"
              type={{
                inputType: "text",
                placeholder: "Enter your first name and surname",
              }}
              errors={errors}
            />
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
            <Box className="py-4">
              <ButtonWithSubmit
                isSubmitting={isSubmitting}
                isDisabled={!(email && name && password)}
                size="xl"
                className=" rounded-2xl"
                onPress={handleSubmit(submit, handleSubmitErrorHandler)}
              >
                <ButtonText> Create account</ButtonText>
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

        <HStack className="justify-center" space="md">
          <Text>Already have an account?</Text>
          <Link href="/signin">
            <Text className=" text-primary-500 font-bold">Login</Text>
          </Link>
        </HStack>
      </Container>
    </SafeAreaView>
  );
};
export default SignUpPage;
