import { View } from "react-native";
import React from "react";
import Container from "@/components/Container";
import { Icon } from "@/components/ui/icon";
import { TriangleAlert } from "lucide-react-native";
import { Text } from "@/components/ui/text";
import { Box } from "@/components/ui/box";
import { useForm } from "react-hook-form";
import Input from "@/components/Input";
import { Button, ButtonText } from "@/components/ui/button";
import { Stack } from "expo-router";

const DeleteAccountPage = () => {
  const { control } = useForm();
  return (
    <Container className=" gap-4" full paddingX>
      <Icon className=" text-error-500 w-10 h-10" as={TriangleAlert} />
      <Text>
        Deleting this account is an irreversible action and it means you will
        loose all the data associated with this account. To proceed with
        deleting your account, type “DELETE MY ACCOUNT” as seen.
      </Text>
      <Box className=" gap-4 py-4">
        <Input
          control={control}
          name="command"
          type={{ inputType: "text", placeholder: "Enter command above" }}
          label='Type "DELETE MY ACCOUNT"'
        />
        <Input
          control={control}
          name="password"
          type={{
            inputType: "text",
            placeholder: "Type your password",
            secureTextEntry: true,
          }}
          label="Password"
        />
      </Box>
      <Box className=" gap-4">
        <Button size="xl" className=" rounded-xl">
          <ButtonText>Cancel</ButtonText>
        </Button>
        <Button
          size="lg"
          className=" rounded-xl"
          action="negative"
          variant="outline"
        >
          <ButtonText className=" text-error-500">Delete account</ButtonText>
        </Button>
      </Box>
      <Stack.Screen options={{ title: "Delete account" }} />
    </Container>
  );
};

export default DeleteAccountPage;
