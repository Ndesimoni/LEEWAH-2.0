import { View, Text } from "react-native";
import React, { useState } from "react";
import Container from "@/components/Container";
import { Heading } from "@/components/ui/heading";
import Input from "@/components/Input";
import { useForm } from "react-hook-form";
import { Eye, EyeOff } from "lucide-react-native";
import { Box } from "@/components/ui/box";
import { Button, ButtonText } from "@/components/ui/button";
import { Stack } from "expo-router";

const ChangePasswordPage = () => {
  const {
    control,
    formState: { errors },
  } = useForm();
  const [passwordVisible1, setPasswordVisible1] = useState(false);
  const [passwordVisible2, setPasswordVisible2] = useState(false);

  return (
    <Container paddingX paddingY className=" gap-4">
      <Heading size="sm" className=" uppercase text-typography-700">
        Change Password
      </Heading>
      <Input
        control={control}
        name="password1"
        label="Old Password"
        type={{
          inputType: "text",
          placeholder: "Enter old password",
          rightIcon: !passwordVisible1 ? Eye : EyeOff,
          rightIconOnpress: () => setPasswordVisible1(!passwordVisible1),
          secureTextEntry: !passwordVisible1,
        }}
        errors={errors}
      />
      <Input
        control={control}
        name="password2"
        label="New Password"
        type={{
          inputType: "text",
          placeholder: "Enter new password",
          rightIcon: !passwordVisible2 ? Eye : EyeOff,
          rightIconOnpress: () => setPasswordVisible2(!passwordVisible2),
          secureTextEntry: !passwordVisible2,
        }}
        errors={errors}
      />
      <Box className="py-4">
        <Button size="lg">
          <ButtonText>Save Changes</ButtonText>
        </Button>
      </Box>
      <Stack.Screen options={{ title: "Security" }} />
    </Container>
  );
};

export default ChangePasswordPage;
