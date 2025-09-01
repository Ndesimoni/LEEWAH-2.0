import { ScrollView, View } from "react-native";
import React, { useState } from "react";
import Container from "@/components/Container";
import { SafeAreaView } from "react-native-safe-area-context";

import { VStack } from "@/components/ui/vstack";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { Card } from "@/components/ui/card";
import { HStack } from "@/components/ui/hstack";
import { Button, ButtonText } from "@/components/ui/button";
import { Box } from "@/components/ui/box";
import { Icon } from "@/components/ui/icon";
import { Check } from "lucide-react-native";
import { accountTypesT } from "@/types";
import { router } from "expo-router";
import { accountTypes } from "@/constants";
import { useAppContext } from "@/context/AppContextProvider";

type accountDescriptionT = {
  name: accountTypesT;
  price: number;
  topText: string;
  bottomText: string;
  pointsList: string[];
};

const accountDescriptions: accountDescriptionT[] = [
  {
    name: "parent",
    price: 30000,
    topText:
      "Manage your child's education finances with full control. As a parent, you can:",
    pointsList: [
      "Your role ensures transparency, security and peace of mind",
      "Pay school fees securely and track payment history of more than one child.",
    ],
    bottomText:
      "Choose parent if you are overseeing the educational payments and budget of your children.",
  },
  {
    name: "student",
    price: 10000,
    topText: "Take charge of your educational journey! As a student, You can:",
    pointsList: [
      "Pay school fees securely and track your payment history",
      "Your role ensures transparency, security and independence",
    ],
    bottomText:
      "Choose student if you're managing your own education finances.",
  },
];

function AccountTypeCard(
  props: accountDescriptionT & {
    choose(value: accountTypesT): void;
    selectedType: accountTypesT;
  }
) {
  return (
    <Card
      className={`gap-2 my-2  ${
        props.name === props.selectedType && "bg-[#FEF9E7]"
      }`}
      size={"lg"}
      variant={"filled"}
    >
      <HStack className="items-center justify-between">
        <Heading size="lg" className={"mb-1 capitalize"}>
          {props.name}
        </Heading>
        <Heading>FCFA {props.price.toLocaleString()}</Heading>
      </HStack>
      <Text size="sm">{props.topText}</Text>

      {props.pointsList.map((item, i) => (
        <HStack key={i} space="md">
          <Box className="py-2">
            <Box className=" w-4 h-4 flex justify-center items-center rounded-md bg-primary-500 ">
              <Icon
                width={4}
                className=" text-typography-0 w-2 h-2"
                as={Check}
              />
            </Box>
          </Box>
          <Text>{item}</Text>
        </HStack>
      ))}

      <Text size="sm">{props.bottomText}</Text>
      <Button
        className=" rounded-xl my-2"
        size="xl"
        onPress={() => {
          props.choose(props.name);
        }}
      >
        <ButtonText>Choose</ButtonText>
      </Button>
    </Card>
  );
}

const AccountTypePage = () => {
  const { accountType, setAccountType } = useAppContext();
  const choose = (value: accountTypesT) => {
    setAccountType(value);
    setTimeout(() => {
      router.push("/signup");
    }, 1500);
  };
  return (
    <Container paddingX full>
      <SafeAreaView className="flex-1 py-4">
        <VStack space="md">
          <Heading size="2xl">Sign up as a:</Heading>
          <Text>Please select which best describes you.</Text>
        </VStack>
        <ScrollView showsVerticalScrollIndicator={false}>
          {accountDescriptions.map((item) => (
            <AccountTypeCard
              key={item.name}
              {...item}
              selectedType={accountType}
              choose={choose}
            />
          ))}
        </ScrollView>
      </SafeAreaView>
    </Container>
  );
};
export default AccountTypePage;
