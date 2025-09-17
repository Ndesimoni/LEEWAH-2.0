import { View } from "react-native";
import React from "react";
import { donationsCampaignT } from "@/types";
import { Box } from "./ui/box";
import { Image } from "./ui/image";
import { Button, ButtonIcon, ButtonText } from "./ui/button";
import { Badge, BadgeIcon, BadgeText } from "./ui/badge";
import { Heading } from "./ui/heading";
import { Text } from "./ui/text";
import { Progress, ProgressFilledTrack } from "./ui/progress";
import { HStack } from "./ui/hstack";
import { currency } from "@/constants";
import { Heart, Info } from "lucide-react-native";
import { getMonthDay } from "@/utils";
import { Pressable } from "./ui/pressable";
import { router } from "expo-router";

const DonationCampaignCard = (
  props: donationsCampaignT & { fullDescription?: boolean; paid?: boolean }
) => {
  const percentage = Math.floor(
    (props.amountReceived * 100) / props.amountTargeted
  );

  return (
    <Pressable
      className=" p-4 border rounded-2xl border-typography-200 gap-2"
      onPress={() => {
        router.push({
          pathname: "/stacks/donations/campaign",
          params: { id: props.id },
        });
      }}
    >
      <Box className="relative aspect-video">
        <Image
          className="rounded-2xl"
          size="full"
          source={props.image}
          alt="donation image"
        />
        <Button className=" aspect-square rounded-full absolute top-4 left-4 bg-typography-100">
          <ButtonIcon className="text-primary-300" as={Heart} />
        </Button>
        {props.category === "urgent" && (
          <Badge
            action="error"
            className=" rounded-full top-4 right-4 absolute"
          >
            <BadgeIcon as={Info} />
            <BadgeText>{props.category}</BadgeText>
          </Badge>
        )}
      </Box>
      <Heading>{props.title}</Heading>
      <Text numberOfLines={props.fullDescription ? undefined : 2}>
        {props.description}
      </Text>
      {props.fullDescription ? (
        <Text className="text-primary-500">{`${currency}${props.amountReceived} raised to support ${props.title}`}</Text>
      ) : props.category === "urgent" ? (
        <Text className="text-error-500">
          Need help before {`${getMonthDay(props.endDate)}`}
        </Text>
      ) : null}
      {!props.paid && (
        <>
          <Progress value={percentage}>
            <ProgressFilledTrack />
          </Progress>
          <HStack className=" justify-between items-center">
            <Text size="sm">{`${currency}${props.amountReceived} Raised (${percentage}%)`}</Text>
            <Text size="sm">{`Goal ${props.amountTargeted}`}</Text>
          </HStack>
          <Button
            size="lg"
            className="rounded-xl"
            onPress={(e) => {
              e.stopPropagation();
              !props.fullDescription
                ? router.push({
                    pathname: "/stacks/donations/campaign",
                    params: { id: props.id, action: "donate" },
                  })
                : router.setParams({ action: "donate" });
            }}
          >
            <ButtonText>Donate Now</ButtonText>
          </Button>
        </>
      )}
    </Pressable>
  );
};

export default DonationCampaignCard;
