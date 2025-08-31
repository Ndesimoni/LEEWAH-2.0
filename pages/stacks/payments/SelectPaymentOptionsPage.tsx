import { ScrollView, TouchableOpacity, View } from "react-native";
import React, { FC, ReactNode, useState } from "react";
import { Redirect, router, Stack, useLocalSearchParams } from "expo-router";
import Container from "@/components/Container";
import PaymentStatementCard from "@/components/PaymentStamentCard";
import { Box } from "@/components/ui/box";
import { Heading } from "@/components/ui/heading";
import { Button, ButtonText } from "@/components/ui/button";
import { HStack } from "@/components/ui/hstack";
import { Center } from "@/components/ui/center";
import { Text } from "@/components/ui/text";
import {
  paymentMethodsT,
  studentFeePaymentT,
  subscriptionModesT,
} from "@/types";
import {
  currency,
  paymentOptionsDetails,
  subscriptionModes,
} from "@/constants";
import Svg, { SvgProps } from "react-native-svg";
import GroupToggleButtons from "@/components/GroupToggleButtons";
import { Pressable } from "@/components/ui/pressable";
import { useForm } from "react-hook-form";
import Input from "@/components/Input";
import { mockSchools } from "@/constants/mockedData";
import { studentFeePaymentSchema } from "@/schemas";

const SelectPaymentOptionsPage = () => {
  const paymentKeys = useLocalSearchParams<studentFeePaymentT>();
  const [selectedPaymentMethod, setSelectedPaymentMethod] =
    useState<paymentMethodsT>();
  const [selectedSubscriptionMode, setSelectedSubscriptionMode] =
    useState<subscriptionModesT>("One time");

  const { control } = useForm<{ frequency: number }>();

  // const payment = payments.find((item) => item.id === subcriptionId);

  if (!studentFeePaymentSchema.safeParse(paymentKeys).success) {
    return <Redirect href={".."} />;
  }
  return (
    <Container full paddingX>
      <ScrollView>
        <PaymentStatementCard paymentKeys={paymentKeys} defualtOpen />
        <GroupToggleButtons
          options={subscriptionModes}
          selected={selectedSubscriptionMode}
          updateFunc={(value) => {
            setSelectedSubscriptionMode(value);
          }}
        />
        {selectedSubscriptionMode === "Installment" && (
          <Box className="py-4">
            <Input
              control={control}
              name="frequency"
              label="Select installment frequency"
              type={{
                inputType: "dropDown",
                options: [
                  {
                    displayText: `Pay ${currency} 1000 for 10 days`,
                    value: "1",
                  },
                ],
              }}
            />
          </Box>
        )}
        <Box className="py-10">
          <Heading className=" uppercase text-typography-500 ">
            Select Payment Method
          </Heading>
          {paymentOptionsDetails.map((item) => {
            const Icon = item.icon as FC<SvgProps>;
            return (
              <Pressable
                key={item.name}
                onPress={() => {
                  setSelectedPaymentMethod(item.name);
                }}
              >
                <HStack
                  space="md"
                  className=" items-center justify-between border border-typography-200 my-2 rounded-xl p-4"
                >
                  <Icon width={40} height={40} />
                  <Box className=" flex-1">
                    <Text className="text-typography-800 capitalize">
                      {item.name}
                    </Text>
                    <Text size="sm" className=" text-typography-400">
                      {item.description}
                    </Text>
                  </Box>
                  <Center>
                    <Box
                      className={` ${
                        item.name === selectedPaymentMethod
                          ? "border-primary-500"
                          : "border-typography-500"
                      }  border rounded-full p-1 `}
                    >
                      <Box
                        className={`${
                          item.name === selectedPaymentMethod &&
                          "bg-primary-500 rounded-full"
                        } w-3 h-3  `}
                      ></Box>
                    </Box>
                  </Center>
                </HStack>
              </Pressable>
            );
          })}
        </Box>
        <Button
          onPress={() => {
            router.push({
              pathname: "/stacks/payments/pay",
              params: {
                paymentMethod: selectedPaymentMethod,
                subscriptionMode: selectedSubscriptionMode,
                ...paymentKeys,
              },
            });
          }}
          isDisabled={!selectedPaymentMethod}
        >
          <ButtonText>Proceed</ButtonText>
        </Button>
      </ScrollView>
      <Stack.Screen options={{ title: "School fees Payments" }}></Stack.Screen>
    </Container>
  );
};

export default SelectPaymentOptionsPage;
