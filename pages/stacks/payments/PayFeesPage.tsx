import { View, Text } from "react-native";
import React from "react";
import Container from "@/components/Container";
import { Redirect, router, Stack, useLocalSearchParams } from "expo-router";
import { payments } from "./ListPaymentsPage";
import PaymentStatementCard from "@/components/PaymentStamentCard";
import { useForm } from "react-hook-form";
import Input from "@/components/Input";
import { Button, ButtonText } from "@/components/ui/button";
import { ButtonWithSubmit } from "@/components/hoc/ButtonWithSubmit";
import { fakeRequest } from "@/utils";
import { useToastContext } from "@/components/context/ToastContextProvider";
import { Box } from "@/components/ui/box";
import { Heading } from "@/components/ui/heading";

const PayFeesPage = () => {
  const { subcriptionId } = useLocalSearchParams<{ subcriptionId: string }>();
  const payment = payments.find((item) => item.id === subcriptionId);
  const {
    control,
    formState: { isSubmitting },
    handleSubmit,
  } = useForm();

  const toast = useToastContext();

  async function submit() {
    await fakeRequest();
    toast.show({ message: "Payment successful" });
    router.dismissAll();
    router.replace("/tabs");
  }

  if (!payment) {
    return <Redirect href={".."} />;
  }
  return (
    <Container className="gap-4" full paddingX>
      <Heading>Enter Your Momo Details</Heading>
      <Box>
        <Text>Amount</Text>
        <PaymentStatementCard {...payment} minimal />
      </Box>
      <Input
        label="Phone Number"
        control={control}
        name="phone"
        type={{
          inputType: "text",
          keyboardType: "number-pad",
          placeholder: "Enter phone number",
        }}
      />
      <Input
        label="OTP"
        control={control}
        name="otp"
        type={{
          inputType: "text",
          keyboardType: "number-pad",
          placeholder: "Enter the otp sent to your number",
        }}
      />
      <ButtonWithSubmit
        size="lg"
        className=" rounded-xl mt-10"
        isSubmitting={isSubmitting}
        onPress={handleSubmit(submit)}
      >
        <ButtonText>Make Payment</ButtonText>
      </ButtonWithSubmit>
      <Stack.Screen options={{ title: "School fees Payments" }}></Stack.Screen>
    </Container>
  );
};

export default PayFeesPage;
