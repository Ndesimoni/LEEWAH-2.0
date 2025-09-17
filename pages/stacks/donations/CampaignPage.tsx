import {
  Avatar,
  AvatarGroup,
  AvatarBadge,
  AvatarFallbackText,
  AvatarImage,
} from "@/components/ui/avatar";
import { Check, User } from "lucide-react-native";
import { VStack } from "@/components/ui/vstack";
import { Icon } from "@/components/ui/icon";

import { View, FlatList, ScrollView } from "react-native";
import React, { useEffect, useRef, useState } from "react";
import Container from "@/components/Container";
import { Box } from "@/components/ui/box";
import { Heading } from "@/components/ui/heading";
import { LinearGradient } from "expo-linear-gradient";
import { useForm } from "react-hook-form";
import Input from "@/components/Input";
import { Heart, Info, Search } from "lucide-react-native";
import GroupToggleButtons from "@/components/GroupToggleButtons";
import { donationsCampaignT } from "@/types";
import { currency, demoProfileImage, donationCategories } from "@/constants";
import { Button, ButtonIcon, ButtonText } from "@/components/ui/button";
import { Image } from "@/components/ui/image";
import { Badge, BadgeIcon, BadgeText } from "@/components/ui/badge";
import { Progress, ProgressFilledTrack } from "@/components/ui/progress";
import { HStack } from "@/components/ui/hstack";
import { Text } from "@/components/ui/text";
import { Center } from "@/components/ui/center";
import DonationCampaignCard from "@/components/DonationCampaignCard";
import { Redirect, Stack, useLocalSearchParams } from "expo-router";
import { campaigns } from "./DonationsListPage";
import HeadingParagraphsBlocks from "@/components/HeadingParagraphsBlocks";
import {
  Checkbox,
  CheckboxIcon,
  CheckboxIndicator,
  CheckboxLabel,
} from "@/components/ui/checkbox";
import { Textarea, TextareaInput } from "@/components/ui/textarea";
import {
  Drawer,
  DrawerBackdrop,
  DrawerBody,
  DrawerContent,
  DrawerHeader,
} from "@/components/ui/drawer";
const CampaignPage = () => {
  const { id, action } = useLocalSearchParams<{
    id: string;
    action?: "donate";
  }>();
  const paymentSection = useRef(1249);
  const [showRecentSupportsModal, setShowRecentSupportsModal] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);
  const { control } = useForm();
  const campaign = campaigns.find((item) => item.id === id);
  useEffect(() => {
    action === "donate" &&
      scrollViewRef.current?.scrollToEnd({
        animated: true,
      });
  }, [action, paymentSection.current]);

  if (!campaign) {
    return <Redirect href={".."} />;
  }
  return (
    <>
      <ScrollView className="pb-10" ref={scrollViewRef}>
        <Container className=" gap-4 pb-10" paddingX paddingY full>
          <DonationCampaignCard {...campaign} fullDescription paid={false} />
          <Box>
            <Heading size="md" className=" text-typography-500 capitalize">
              Story
            </Heading>
            {campaign.story.map((item) => (
              <HeadingParagraphsBlocks key={item.heading} {...item} />
            ))}
          </Box>
          <Box>
            <HStack className=" items-center justify-between">
              <Heading size="md" className=" text-typography-500 capitalize">
                Recent Supporters
              </Heading>
              <Button
                variant="link"
                onPress={() => {
                  setShowRecentSupportsModal(true);
                }}
              >
                <ButtonText>See All</ButtonText>
              </Button>
            </HStack>
            {[1, 2, 3, 4].map((item) => (
              <HStack
                key={item}
                className=" py-2 items-center justify-between"
                space="md"
              >
                <Avatar size={"sm"}>
                  <AvatarFallbackText>Jane Doe</AvatarFallbackText>
                  <AvatarImage
                    source={{
                      uri: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80",
                    }}
                  />
                </Avatar>
                <Box className=" flex-1">
                  <Text>Jane Doe</Text>
                </Box>
                <Text>{`${currency}${1000}`}</Text>
              </HStack>
            ))}
          </Box>
          <Box className=" gap-4">
            <Heading size="md" className=" text-typography-500 capitalize">
              Make a donation
            </Heading>
            <Input
              control={control}
              name="amount"
              type={{
                inputType: "text",
                keyboardType: "number-pad",
                placeholder: "Enter an amount",
              }}
              label="Amount"
            />
            <HStack space="sm">
              <Button className="flex-1 rounded-3xl bg-primary-50" size="sm">
                <ButtonText className="text-primary-500">
                  {currency} {1000}
                </ButtonText>
              </Button>
              <Button className="flex-1 rounded-3xl bg-primary-50" size="sm">
                <ButtonText className="text-primary-500">
                  {currency} {2000}
                </ButtonText>
              </Button>
              <Button className="flex-1 rounded-3xl bg-primary-50" size="sm">
                <ButtonText className="text-primary-500">
                  {currency} {5000}
                </ButtonText>
              </Button>
            </HStack>
            <Checkbox value="monthly">
              <CheckboxIndicator>
                <CheckboxIcon as={Check} />
              </CheckboxIndicator>
              <CheckboxLabel>Make this a monthly donation</CheckboxLabel>
            </Checkbox>
            <Checkbox value="anonymous">
              <CheckboxIndicator>
                <CheckboxIcon as={Check} />
              </CheckboxIndicator>
              <CheckboxLabel>Donate anonymously</CheckboxLabel>
            </Checkbox>
          </Box>
          <Box>
            <Text>{`Leave a message (optional)`}</Text>
            <Textarea>
              <TextareaInput />
            </Textarea>
          </Box>
          <Button>
            <ButtonText>Donate Now</ButtonText>
          </Button>
        </Container>
        <Stack.Screen options={{ title: "Donation campaign" }} />
      </ScrollView>
      {true && (
        //@ts-ignore
        <Drawer
          isOpen={showRecentSupportsModal}
          onClose={() => {
            setShowRecentSupportsModal(false);
          }}
          anchor="bottom"
        >
          <DrawerBackdrop />

          <DrawerContent className={" rounded-t-3xl h-[40vh] "}>
            <DrawerHeader className="rounded-t-2xl">
              <Box>
                <Heading>Recent supporters</Heading>
              </Box>
            </DrawerHeader>
            <DrawerBody className=" gap-8">
              {[1, 2, 3, 4].map((item) => (
                <HStack
                  key={item}
                  className=" py-2 items-center justify-between"
                  space="md"
                >
                  <Avatar size={"sm"}>
                    <AvatarFallbackText>Jane Doe</AvatarFallbackText>
                    <AvatarImage
                      source={{
                        uri: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80",
                      }}
                    />
                  </Avatar>
                  <Box className=" flex-1">
                    <Text>Jane Doe</Text>
                  </Box>
                  <Text>{`${currency}${1000}`}</Text>
                </HStack>
              ))}
            </DrawerBody>
          </DrawerContent>
        </Drawer>
      )}
    </>
  );
};
export default CampaignPage;
