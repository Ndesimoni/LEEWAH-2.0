import { View } from "react-native";
import React, { useState } from "react";
import { HStack } from "./ui/hstack";
import { Icon } from "./ui/icon";
import {
  CheckCircle,
  CheckCircle2,
  Clock5,
  FileText,
} from "lucide-react-native";
import { Box } from "./ui/box";
import { Heading } from "./ui/heading";
import { Text } from "./ui/text";
import { Button, ButtonText } from "./ui/button";
import { paymentStatesT } from "@/types";
import { Divider } from "./ui/divider";
import { currency } from "@/constants";
import { router } from "expo-router";

export type PaymentStatementCardT = {
  id: string;
  paymentState: paymentStatesT;
  purpose: string;
  details: Record<string, number>;
  isListing?: boolean;
  minimal?: boolean;
  defualtOpen?: boolean;
};

const PaymentStatementCard = ({
  paymentState,
  purpose,
  details,
  isListing,
  id,
  minimal,
  defualtOpen = false,
}: PaymentStatementCardT) => {
  const [showDetails, setShowDetails] = useState(defualtOpen);
  const total = Object.values(details).reduce((a, b) => a + b, 0);

  return (
    <Box className="p-2 my-2 border rounded-md border-typography-100">
      <HStack className=" justify-between items-center my-2 " space="md">
        {!minimal && (
          <>
            {paymentState === "due" ? (
              <Icon
                className="text-typography-50 fill-primary-500  w-6 h-6"
                as={FileText}
              />
            ) : paymentState === "upcoming" ? (
              <Icon
                className="text-typography-50 fill-secondary-800  w-6 h-6"
                as={Clock5}
              />
            ) : (
              <Icon
                className="text-typography-50 fill-success-500  w-6 h-6"
                as={CheckCircle2}
              />
            )}
          </>
        )}

        <Box className=" flex-1">
          {!minimal && <Text className=" capitalize">{purpose}</Text>}
          <Heading> {`${currency} ${total}`}</Heading>
        </Box>
        <Button
          size="lg"
          variant="link"
          onPress={(e) => {
            e.stopPropagation();
            paymentState !== "due" || !isListing
              ? setShowDetails((prev) => !prev)
              : router.push({
                  pathname: "/stacks/payments/select-options",
                  params: {
                    subcriptionId: id,
                  },
                });
          }}
        >
          <ButtonText>
            {paymentState === "due" && isListing
              ? "Pay Now"
              : !showDetails
              ? "View details"
              : "Hide Details"}
          </ButtonText>
        </Button>
      </HStack>
      {showDetails && (
        <>
          <Divider />
          <Box className="p-2 gap-2">
            {Object.keys(details).map((item) => (
              <HStack key={item} className=" items-center justify-between">
                <Text className=" capitalize">{item}:</Text>
                <Text className="font-medium uppercase">
                  {`${currency} ${details[item]}`}
                </Text>
              </HStack>
            ))}
            <HStack className=" items-center justify-between">
              <Text className=" capitalize" bold>
                Total:
              </Text>
              <Text className="uppercase text-primary-500" bold>
                {`${currency} ${total}`}
              </Text>
            </HStack>
          </Box>
        </>
      )}
    </Box>
  );
};

export default PaymentStatementCard;
