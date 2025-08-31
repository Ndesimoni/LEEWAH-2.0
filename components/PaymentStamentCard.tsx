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
import { paymentStatesT, schoolT, studentFeePaymentT } from "@/types";
import { Divider } from "./ui/divider";
import { currency } from "@/constants";
import { router } from "expo-router";
import { mockSchools } from "@/constants/mockedData";
import { getStudentFeeTotal } from "@/utils";

type semisterT = schoolT["grades"][number]["semisters"][number];

export type PaymentStatementCardT = {
  paymentKeys: studentFeePaymentT;
  isListing?: boolean;
  minimal?: boolean;
  defualtOpen?: boolean;
};

const PaymentStatementCard = ({
  paymentKeys,
  isListing,
  minimal,
  defualtOpen = false,
}: PaymentStatementCardT) => {
  const [showDetails, setShowDetails] = useState(defualtOpen);

  const { semister, total } = getStudentFeeTotal(paymentKeys);

  const paymentState: paymentStatesT = "due";

  if (!semister) {
    return null;
  }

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
          {!minimal && <Text className=" capitalize">{semister.name}</Text>}
          <Heading> {`${currency} ${total?.toLocaleString()}`}</Heading>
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
                  params: { ...paymentKeys },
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
            {semister.fees.map((item) => (
              <HStack
                key={item.purpose}
                className=" items-center justify-between"
              >
                <Text className=" capitalize">{item.purpose}:</Text>
                <Text className="font-medium uppercase">
                  {`${currency} ${item.amount.toLocaleString()}`}
                </Text>
              </HStack>
            ))}
            <HStack className=" items-center justify-between">
              <Text className=" capitalize" bold>
                Total:
              </Text>
              <Text className="uppercase text-primary-500" bold>
                {`${currency} ${total?.toLocaleString()}`}
              </Text>
            </HStack>
          </Box>
        </>
      )}
    </Box>
  );
};

export default PaymentStatementCard;
