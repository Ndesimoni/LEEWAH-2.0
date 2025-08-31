import {
  Avatar,
  AvatarGroup,
  AvatarBadge,
  AvatarFallbackText,
  AvatarImage,
} from "@/components/ui/avatar";
import { User } from "lucide-react-native";
import { VStack } from "@/components/ui/vstack";

import { ScrollView, View } from "react-native";
import React, { useState } from "react";
import Container from "@/components/Container";
import { HStack } from "@/components/ui/hstack";
import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import { Heading } from "@/components/ui/heading";
import { currency } from "@/constants";
import { Button, ButtonIcon, ButtonText } from "@/components/ui/button";
import {
  Banknote,
  ChevronRight,
  CreditCard,
  Eye,
  Phone,
  WalletMinimal,
} from "lucide-react-native";
import { Icon } from "@/components/ui/icon";
import { Pressable } from "@/components/ui/pressable";
import {
  Drawer,
  DrawerBackdrop,
  DrawerBody,
  DrawerContent,
  DrawerHeader,
} from "@/components/ui/drawer";
import { Link, router } from "expo-router";
import { paymentHistories } from "../stacks/wallet/WalletHistoryPage";
import WalletHistoryCard from "@/components/WalletHistoryCard";
import { Divider } from "@/components/ui/divider";
import { mockPayments, mockSchools } from "@/constants/mockedData";
import { useAppContext } from "@/context/AppContextProvider";
const WalletPage = () => {
  const [showFundingDrawer, setShowFundingDrawer] = useState(false);
  const [showBalance, setShowBalance] = useState(false);
  const { balance } = useAppContext();

  function toggleShowFundingDrawer() {
    setShowFundingDrawer(!showFundingDrawer);
  }
  function toggleShowBalance() {
    setShowBalance(!showBalance);
  }

  return (
    <>
      <Container className="gap-2" full paddingX>
        <HStack className="items-center justify-between">
          <Box className=" gap-4 py-2 flex-1">
            <Text size="sm">Total wallet balance</Text>
            <Heading size="xl">
              {" "}
              {`${currency} ${showBalance ? balance : "****"}`}{" "}
            </Heading>
            <Text size="sm" className="text-primary-500">
              Upcoming payments
            </Text>
          </Box>
          <Button
            variant="link"
            action="default"
            size="sm"
            onPress={toggleShowBalance}
          >
            <ButtonIcon as={Eye} />
            <ButtonText className="text-typography-900">
              {showBalance ? "Hide" : "Show"} balance
            </ButtonText>
          </Button>
        </HStack>
        <HStack space="lg">
          <Button
            variant="outline"
            className="flex-1 rounded-xl"
            onPress={() => {
              router.push("/stacks/payments");
            }}
          >
            <ButtonIcon as={Banknote} />
            <ButtonText>Make Payment</ButtonText>
          </Button>
          <Button
            variant="solid"
            className="flex-1 rounded-xl"
            onPress={toggleShowFundingDrawer}
          >
            <ButtonIcon as={WalletMinimal} />
            <ButtonText>Fund Wallet</ButtonText>
          </Button>
        </HStack>
        <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
          <Box className="py-4 gap-2  ">
            <Divider className="my-2" />
            <Heading className=" capitalize text-typography-600  " size="sm">
              Payment methods
            </Heading>
            <Box className=" gap-4 py-2">
              <Link href={"/stacks/wallet/cards"} asChild>
                <Pressable>
                  <HStack className=" items-center  justify-between">
                    <HStack className=" items-center" space="md">
                      <Icon
                        className=" text-secondary-800 w-8 h-8"
                        as={CreditCard}
                      />
                      <Text>Card</Text>
                    </HStack>
                    <Icon as={ChevronRight} />
                  </HStack>
                </Pressable>
              </Link>
              <Pressable>
                <HStack className=" items-center  justify-between">
                  <HStack className=" items-center" space="md">
                    <Icon className="text-primary-500 w-8 h-8" as={Phone} />
                    <Text>MoMo</Text>
                  </HStack>
                  <Icon as={ChevronRight} />
                </HStack>
              </Pressable>
            </Box>
          </Box>
          <Box className=" gap-2">
            <Divider className="my-2" />
            <HStack className=" justify-between items-center">
              <Heading className=" capitalize text-typography-600  " size="sm">
                Wallet History
              </Heading>
              <Link href={"/stacks/wallet/history"} asChild>
                <Button variant="link" size="sm">
                  <ButtonText>View All</ButtonText>
                </Button>
              </Link>
            </HStack>
            <Box className="gap-2">
              {mockPayments
                .map((item) => ({ ...item }))
                .map((item, index) => (
                  <Box key={index}>
                    <WalletHistoryCard {...item} />
                    <Divider className="my-2" />
                  </Box>
                ))}
            </Box>
          </Box>
        </ScrollView>
      </Container>

      {true && (
        //@ts-ignore
        <Drawer
          isOpen={showFundingDrawer}
          onClose={toggleShowFundingDrawer}
          size="sm"
          anchor="bottom"
        >
          <DrawerBackdrop />
          <DrawerContent className={" rounded-t-3xl h-[30vh] "}>
            <DrawerHeader className="rounded-t-2xl">
              <Heading>Choose funding method</Heading>
            </DrawerHeader>
            <DrawerBody className=" gap-8">
              <Box className=" gap-4 py-2">
                <Link
                  href={`/stacks/wallet/fund-wallet?mode=card`}
                  onPress={toggleShowFundingDrawer}
                  asChild
                >
                  <Pressable className=" p-4 border border-typography-100 rounded-xl">
                    <HStack className=" items-center  justify-between">
                      <HStack className=" items-center" space="md">
                        <Icon
                          className=" text-secondary-800 w-8 h-8"
                          as={CreditCard}
                        />
                        <Text>Card</Text>
                      </HStack>
                      <Icon as={ChevronRight} />
                    </HStack>
                  </Pressable>
                </Link>
                <Link
                  href={`/stacks/wallet/fund-wallet?mode=momo`}
                  onPress={toggleShowFundingDrawer}
                  asChild
                >
                  <Pressable className=" p-4 border border-typography-100 rounded-xl">
                    <HStack className=" items-center  justify-between">
                      <HStack className=" items-center" space="md">
                        <Icon className="text-primary-500 w-8 h-8" as={Phone} />
                        <Text>MoMo</Text>
                      </HStack>
                      <Icon as={ChevronRight} />
                    </HStack>
                  </Pressable>
                </Link>
              </Box>
            </DrawerBody>
          </DrawerContent>
        </Drawer>
      )}
    </>
  );
};
export default WalletPage;
