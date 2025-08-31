import { ScrollView, View } from "react-native";
import React, { useState } from "react";
import Container from "@/components/Container";
import { useForm } from "react-hook-form";
import Input from "@/components/Input";
import Mastercard from "@/assets/images/mastercard.svg";
import { HStack } from "@/components/ui/hstack";
import { Box } from "@/components/ui/box";
import { Icon } from "@/components/ui/icon";
import { ChevronDown, Plus } from "lucide-react-native";
import { Button, ButtonIcon, ButtonText } from "@/components/ui/button";
import { useToastContext } from "@/components/context/ToastContextProvider";
import { Text } from "@/components/ui/text";
import { Pressable } from "@/components/ui/pressable";
import {
  Drawer,
  DrawerBackdrop,
  DrawerBody,
  DrawerContent,
  DrawerHeader,
} from "@/components/ui/drawer";
import { Heading } from "@/components/ui/heading";
import { Link, router, Stack, useLocalSearchParams } from "expo-router";
import { creditCardT, paymentModesT } from "@/types";
import CreditCardCard from "@/components/CreditCardCard";
import { fakeRequest, handleSubmitErrorHandler } from "@/utils";
import { ButtonWithSubmit } from "@/components/hoc/ButtonWithSubmit";
import { mockCreditCards } from "@/constants/mockedData";
import { useAppContext } from "@/context/AppContextProvider";

type topUpBalanceT = { phone: string; amount: string; otp: string };

const WalletFundingPage = () => {
  const { mode } = useLocalSearchParams<{ mode: paymentModesT }>();
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<topUpBalanceT>();
  const [cardInUse, setCardInUse] = useState(
    mockCreditCards.find((item) => item.isDefault) ?? mockCreditCards[0]
  );
  const [showDrawer, setShowDrawer] = useState(false);
  function toggleShowDrawer() {
    setShowDrawer(!showDrawer);
  }

  const { setBalance, balance } = useAppContext();
  const toast = useToastContext();

  async function submit(data: topUpBalanceT) {
    await fakeRequest();
    toast.show({ message: "Wallet funded successfully" });
    setBalance(balance + parseInt(data.amount));
    router.back();
  }
  return (
    <>
      <ScrollView className="flex-1">
        <Container paddingX paddingY className=" gap-4">
          {mode === "card" ? (
            <>
              <Box className="gap-2">
                <Text size="lg">Fund wallet from</Text>
                <CreditCardCard {...cardInUse} onPress={toggleShowDrawer} />
              </Box>

              <Input
                control={control}
                name="amount"
                type={{
                  inputType: "text",
                  keyboardType: "number-pad",
                  placeholder: "Amount to top up",
                }}
                label="Amount"
              />
            </>
          ) : (
            <>
              <Input
                control={control}
                name="phone"
                type={{
                  inputType: "text",
                  keyboardType: "number-pad",
                  placeholder: "Enter your MoMo phone number",
                }}
                label="Phone"
              />
              <Input
                control={control}
                name="amount"
                type={{
                  inputType: "text",
                  keyboardType: "number-pad",
                  placeholder: "Amount to top up",
                }}
                label="Amount"
              />
              <Input
                control={control}
                name="otp"
                type={{
                  inputType: "text",
                  keyboardType: "number-pad",
                  placeholder: "Enter your secret code",
                }}
                label="OTP"
              />
            </>
          )}
          <ButtonWithSubmit
            size="xl"
            className=" rounded-xl my-4"
            onPress={handleSubmit(submit, handleSubmitErrorHandler)}
            isSubmitting={isSubmitting}
          >
            <ButtonText>Proceed</ButtonText>
          </ButtonWithSubmit>
        </Container>
      </ScrollView>
      {true && (
        //@ts-ignore
        <Drawer
          isOpen={showDrawer}
          onClose={toggleShowDrawer}
          size="sm"
          anchor="bottom"
        >
          <DrawerBackdrop />
          <DrawerContent className={" rounded-t-3xl h-[40vh] "}>
            <DrawerHeader className="rounded-t-2xl">
              <Heading>Choose a card</Heading>
            </DrawerHeader>
            <DrawerBody className=" gap-8">
              <ScrollView>
                <Box className=" gap-4 py-2">
                  {mockCreditCards.map((item) => (
                    <CreditCardCard
                      key={item.number}
                      {...item}
                      className="bg-transparent border border-typography-200 rounded-xl"
                      chevronRight
                      onPress={() => {
                        setCardInUse(item);
                        toggleShowDrawer();
                      }}
                    />
                  ))}
                </Box>
                <HStack className="pt-2">
                  <Button size="lg" variant="link">
                    <ButtonIcon as={Plus} />
                    <ButtonText>Add New Card</ButtonText>
                  </Button>
                </HStack>
              </ScrollView>
            </DrawerBody>
          </DrawerContent>
        </Drawer>
      )}
      <Stack.Screen options={{ title: "Fund wallet" }} />
    </>
  );
};

export default WalletFundingPage;
