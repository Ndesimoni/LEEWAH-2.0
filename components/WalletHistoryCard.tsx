import { View } from "react-native";
import React from "react";
import { HStack } from "./ui/hstack";
import { Avatar, AvatarFallbackText, AvatarImage } from "./ui/avatar";
import { Box } from "./ui/box";
import { Text } from "./ui/text";
import { currency } from "@/constants";
import { paymentHistoryT, paymentModesT, paymentT } from "@/types";
import { mockSchools } from "@/constants/mockedData";

const WalletHistoryCard = (
  props: paymentT & { isSchoolFee?: boolean; fundingMode?: paymentModesT }
) => {
  const title =
    mockSchools.find((school) => school.id === props.school)?.name ?? "";
  return (
    <HStack space="md" className=" items-center">
      <Avatar size={"lg"}>
        <AvatarFallbackText>{title}</AvatarFallbackText>
        {props.fundingMode && (
          <AvatarImage source={require("@/assets/images/mastercard.svg")} />
        )}
      </Avatar>
      <Box className=" flex-1">
        <Text size="lg" className=" capitalize" numberOfLines={2}>
          {title} {props.fundingMode && `(${props.fundingMode})`}
        </Text>
        <Text size="sm">{new Date(props.date).toLocaleDateString()}</Text>
      </Box>
      <Text bold>
        {currency} {props.amountPaid}
      </Text>
    </HStack>
  );
};

export default WalletHistoryCard;
