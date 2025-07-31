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
import { fakeRequest } from "@/utils";
import { ButtonWithSubmit } from "@/components/hoc/ButtonWithSubmit";

export const cards: creditCardT[] = [
  {
    number: "1234234556774567",
    code: "123",
    exp: "02/26",
    type: "visa",
    isDefault: true,
  },
  {
    number: "1234230556770567",
    code: "123",
    exp: "02/26",
    type: "visa",
  },
];

const WalletFundingPage = () => {
  const { mode } = useLocalSearchParams<{ mode: paymentModesT }>();
  const { control } = useForm();
  const [cardInUse, setCardInUse] = useState(
    cards.find((item) => item.isDefault) ?? cards[0]
  );
  const [showDrawer, setShowDrawer] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  function toggleShowDrawer() {
    setShowDrawer(!showDrawer);
  }
  const toast = useToastContext();

  async function submit() {
    setSubmitting(true);
    await fakeRequest();
    toast.show({ message: "Wallet funded successfully" });
    setSubmitting(false);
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
            onPress={submit}
            isSubmitting={submitting}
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
                  {cards.map((item) => (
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
