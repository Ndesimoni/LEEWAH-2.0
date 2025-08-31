import { View, Text } from "react-native";
import React from "react";
import Container from "@/components/Container";
import { Redirect, router, Stack, useLocalSearchParams } from "expo-router";
import PaymentStatementCard from "@/components/PaymentStamentCard";
import { useForm } from "react-hook-form";
import Input from "@/components/Input";
import { Button, ButtonText } from "@/components/ui/button";
import { ButtonWithSubmit } from "@/components/hoc/ButtonWithSubmit";
import { fakeRequest, getStudentFeeTotal } from "@/utils";
import { useToastContext } from "@/components/context/ToastContextProvider";
import { Box } from "@/components/ui/box";
import { Heading } from "@/components/ui/heading";
import {
  paymentMethodsT,
  paymentModesT,
  paymentT,
  studentFeePaymentT,
  subscriptionModesT,
} from "@/types";
import {
  mockCreditCards,
  mockPayments,
  mockSchools,
} from "@/constants/mockedData";
import CreditCardCard from "@/components/CreditCardCard";

const PayFeesPage = () => {
  const { paymentMethod, subscriptionMode, ...paymentKeys } =
    useLocalSearchParams<
      studentFeePaymentT & {
        paymentMethod: paymentMethodsT;
        subscriptionMode: subscriptionModesT;
      }
    >();

  const { total } = getStudentFeeTotal(paymentKeys);

  const {
    control,
    formState: { isSubmitting },
    handleSubmit,
  } = useForm();

  const toast = useToastContext();

  async function submit() {
    if (!total) {
      throw new Error("Amount required");
    }
    await fakeRequest();
    const payment: paymentT = {
      ...paymentKeys,
      amountPaid: subscriptionMode === "One time" ? total : total / 4,
      date: new Date().toString(),
    };
    mockPayments.push(payment);
    toast.show({ message: "Payment successful" });
    router.dismissAll();
    router.replace("/tabs");
  }

  if (!paymentKeys || !total) {
    return <Redirect href={".."} />;
  }
  return (
    <Container className="gap-4" full paddingX>
      <Heading>Enter Your Momo Details</Heading>
      <Box>
        <Text>Amount</Text>
        <PaymentStatementCard paymentKeys={paymentKeys} minimal />
      </Box>
      {paymentMethod !== "Credit Card" ? (
        <>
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
        </>
      ) : (
        <CreditCardCard {...mockCreditCards[0]} />
      )}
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
