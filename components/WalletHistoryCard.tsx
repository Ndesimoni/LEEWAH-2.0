import { View } from "react-native";
import React from "react";
import { HStack } from "./ui/hstack";
import { Avatar, AvatarFallbackText, AvatarImage } from "./ui/avatar";
import { Box } from "./ui/box";
import { Text } from "./ui/text";
import { currency } from "@/constants";
import { paymentHistoryT } from "@/types";

const WalletHistoryCard = (props: paymentHistoryT) => {
  return (
    <HStack space="md" className=" items-center">
      <Avatar size={"lg"}>
        <AvatarFallbackText>{props.title}</AvatarFallbackText>
        {props.fundingMode && (
          <AvatarImage source={require("@/assets/images/mastercard.svg")} />
        )}
      </Avatar>
      <Box className=" flex-1">
        <Text size="lg" className=" capitalize">
          {props.title} {props.fundingMode && `(${props.fundingMode})`}
        </Text>
        <Text size="sm">{new Date(props.date).toLocaleDateString()}</Text>
      </Box>
      <Text bold>
        {currency} {props.amount}
      </Text>
    </HStack>
  );
};

export default WalletHistoryCard;
