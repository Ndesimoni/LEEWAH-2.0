import { View, Text, ScrollView } from "react-native";
import React, { useEffect, useState } from "react";
import Container from "@/components/Container";
import { Box } from "@/components/ui/box";
import { cards } from "./WalletFundingPage";
import CreditCardCard from "@/components/CreditCardCard";
import { HStack } from "@/components/ui/hstack";
import { Button, ButtonIcon, ButtonText } from "@/components/ui/button";
import { Check, CreditCard, Plus, TriangleAlert, X } from "lucide-react-native";
import { creditCardT } from "@/types";
import { Modal, ModalBackdrop, ModalContent } from "@/components/ui/modal";
import { VStack } from "@/components/ui/vstack";
import { Icon } from "@/components/ui/icon";
import { Heading } from "@/components/ui/heading";
import { useToastContext } from "@/components/context/ToastContextProvider";
import {
  Drawer,
  DrawerBackdrop,
  DrawerBody,
  DrawerContent,
  DrawerHeader,
} from "@/components/ui/drawer";
import { router, Stack } from "expo-router";
import Input from "@/components/Input";
import { useForm } from "react-hook-form";
import {
  Checkbox,
  CheckboxIcon,
  CheckboxIndicator,
  CheckboxLabel,
} from "@/components/ui/checkbox";

const CardListPage = () => {
  const [cardsList, setCardsList] = useState(cards);
  const [cardToRemove, setCardToRemove] = useState<string>();
  const [showAddCardDrawer, setShowAddCardDrawer] = useState(false);
  const addCardForm = useForm<creditCardT>();
  const toast = useToastContext();

  const newCardNumber = addCardForm.watch("number");
  const newCardExp = addCardForm.watch("exp");

  //   useEffect(() => {
  //     if (newCardNumber && !(newCardNumber.replace(" ", "").length % 4)) {
  //       addCardForm.setValue("number", newCardNumber + " ");
  //     }
  //   }, [newCardNumber]);

  //   useEffect(() => {
  //     if (newCardExp && !(newCardExp.replace("/", "").length % 3)) {
  //       addCardForm.setValue("exp", `${newCardExp}/`);
  //     }
  //   }, [newCardExp]);

  function getCardOptions(card: creditCardT) {
    return [
      ...(card.isDefault
        ? []
        : [
            {
              title: "Make default",
              onPress: () => {
                const newCards = cards.map((item, i) => {
                  if (item.number === card.number) {
                    item.isDefault = true;
                  } else {
                    delete item.isDefault;
                  }
                  return item;
                });
                setCardsList(newCards);
              },
            },
          ]),
      {
        title: "Delete card",
        danger: true,
        onPress: () => {
          setCardToRemove(card.number);
        },
      },
    ];
  }
  function closeCardRemovalModal() {
    setCardToRemove(undefined);
  }
  function toggleShowAddCardDrawer() {
    setShowAddCardDrawer(!showAddCardDrawer);
  }

  return (
    <>
      <Container full paddingX paddingY>
        <ScrollView>
          <HStack className="pt-2">
            <Button size="lg" variant="link" onPress={toggleShowAddCardDrawer}>
              <ButtonIcon as={Plus} />
              <ButtonText>Add New Card</ButtonText>
            </Button>
          </HStack>

          <Box className=" gap-4 py-2">
            {cardsList.map((item, index) => (
              <CreditCardCard
                key={item.number}
                {...item}
                className="bg-transparent border border-typography-200 rounded-xl"
                edits={getCardOptions(item)}
              />
            ))}
          </Box>
        </ScrollView>
      </Container>
      {true && (
        //@ts-ignore
        <Modal
          isOpen={cardToRemove !== undefined}
          onClose={closeCardRemovalModal}
        >
          <ModalBackdrop></ModalBackdrop>
          <ModalContent
            className={
              " flex-1 bg-transparent border-transparent justify-end w-screen"
            }
          >
            <VStack
              space="xl"
              className=" bg-white rounded-2xl  px-6 py-12 items-center gap-10"
            >
              <Icon
                size="xl"
                className=" w-10 h-10 text-error-500"
                as={TriangleAlert}
              />
              <Heading className=" text-center">
                Are you sure you want to remove this card?
              </Heading>

              <HStack className="items-center" space="md">
                <Button
                  className=" rounded-xl flex-1 bg-success-50"
                  variant="link"
                  onPress={closeCardRemovalModal}
                >
                  <ButtonText>No, go back</ButtonText>
                </Button>
                <Button
                  className=" rounded-xl bg-error-100 flex-1"
                  onPress={() => {
                    const newCards = cardsList.filter((item) => {
                      return item.number !== cardToRemove;
                    });
                    setCardsList(newCards);
                    closeCardRemovalModal();
                    toast.show({ message: "Card removed successfully" });
                  }}
                >
                  <ButtonText className=" text-error-500">
                    Yes, remove it
                  </ButtonText>
                </Button>
              </HStack>
            </VStack>
          </ModalContent>
        </Modal>
      )}
      {true && (
        //@ts-ignore
        <Drawer
          isOpen={showAddCardDrawer}
          onClose={toggleShowAddCardDrawer}
          anchor="bottom"
        >
          <DrawerBackdrop />

          <DrawerContent className={" rounded-t-3xl h-[90vh]"}>
            <DrawerHeader className="rounded-t-2xl">
              <Box className="flex-1">
                <Heading>Add new card</Heading>
              </Box>
              <Button
                className=" p-2 rounded-md aspect-square border bg-transparent"
                onPress={toggleShowAddCardDrawer}
              >
                <ButtonIcon className="text-typography-900" as={X} />
              </Button>
            </DrawerHeader>
            <DrawerBody className="gap-4 ">
              <Box className=" gap-4 pb-6">
                <Input
                  control={addCardForm.control}
                  name="number"
                  type={{
                    inputType: "text",
                    keyboardType: "number-pad",
                    placeholder: "Enter card number",
                    rightIcon: CreditCard,
                  }}
                  label="Card number"
                />
                <HStack space="sm">
                  <Box className="flex-1">
                    <Input
                      control={addCardForm.control}
                      name="exp"
                      type={{
                        inputType: "text",
                        keyboardType: "number-pad",
                        placeholder: "01/01",
                      }}
                      label="Expiry date"
                    />
                  </Box>
                  <Box className="flex-1">
                    <Input
                      control={addCardForm.control}
                      name="code"
                      type={{
                        inputType: "text",
                        keyboardType: "number-pad",
                        placeholder: "CVV",
                      }}
                      label="Security code"
                    />
                  </Box>
                </HStack>
                <Checkbox value="isDefault">
                  <CheckboxIndicator>
                    <CheckboxIcon as={Check} />
                  </CheckboxIndicator>
                  <CheckboxLabel>Set as default</CheckboxLabel>
                </Checkbox>
              </Box>

              <Button size="lg" className="rounded-lg">
                <ButtonText>Add Card</ButtonText>
              </Button>
              <Box className=" pt-[50vh]"></Box>
            </DrawerBody>
          </DrawerContent>
        </Drawer>
      )}
      <Stack.Screen options={{ title: "Cards" }} />
    </>
  );
};

export default CardListPage;
