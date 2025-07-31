import { View, Text, FlatList } from "react-native";
import React, { useState } from "react";
import Container from "@/components/Container";
import { Button, ButtonGroup, ButtonText } from "@/components/ui/button";
import { HStack } from "@/components/ui/hstack";
import { Icon } from "@/components/ui/icon";
import {
  Check,
  CheckCircle,
  Clock,
  Clock5,
  File,
  FileText,
} from "lucide-react-native";
import { Box } from "@/components/ui/box";
import { Heading } from "@/components/ui/heading";
import GroupToggleButtons from "@/components/GroupToggleButtons";
import { paymentStatesT } from "@/types";
import { paymentStates } from "@/constants";
import PaymentStatementCard, {
  PaymentStatementCardT,
} from "@/components/PaymentStamentCard";
import { Stack } from "expo-router";

export const payments: PaymentStatementCardT[] = [
  {
    id: "01",
    purpose: "first term fees",
    paymentState: "due",
    details: {
      "tuition fee": 4000,
      "books and supplies": 2000,
      uniform: 2000,
      transport: 4000,
    },
  },
  {
    id: "02",
    purpose: "second term fees",
    paymentState: "due",
    details: {
      "tuition fee": 1000,
      "books and supplies": 2000,
      uniform: 2000,
      transport: 4000,
    },
  },
  {
    id: "03",
    purpose: "third term fees",
    paymentState: "due",
    details: {
      "tuition fee": 7000,
      "books and supplies": 2000,
      uniform: 2000,
      transport: 4000,
    },
  },
  {
    id: "04",
    purpose: "first term fees",
    paymentState: "upcoming",
    details: {
      "tuition fee": 4000,
      "books and supplies": 2000,
      uniform: 2000,
      transport: 4000,
    },
  },
  {
    id: "05",
    purpose: "second term fees",
    paymentState: "upcoming",
    details: {
      "tuition fee": 1000,
      "books and supplies": 2000,
      uniform: 2000,
      transport: 4000,
    },
  },
  {
    id: "06",
    purpose: "third term fees",
    paymentState: "upcoming",
    details: {
      "tuition fee": 7000,
      "books and supplies": 2000,
      uniform: 2000,
      transport: 4000,
    },
  },
  {
    id: "07",
    purpose: "first term fees",
    paymentState: "completed",
    details: {
      "tuition fee": 4000,
      "books and supplies": 2000,
      uniform: 2000,
      transport: 4000,
    },
  },
  {
    id: "08",
    purpose: "second term fees",
    paymentState: "completed",
    details: {
      "tuition fee": 1000,
      "books and supplies": 2000,
      uniform: 2000,
      transport: 4000,
    },
  },
  {
    id: "09",
    purpose: "third term fees",
    paymentState: "completed",
    details: {
      "tuition fee": 7000,
      "books and supplies": 2000,
      uniform: 2000,
      transport: 4000,
    },
  },
];

const ListPaymentsPage = () => {
  const [selectedPaymentState, setSelectedPaymentState] =
    useState<paymentStatesT>("due");
  function toggleSelectedState(state: paymentStatesT) {
    setSelectedPaymentState(state);
  }
  return (
    <>
      <Container full paddingX>
        <GroupToggleButtons
          options={paymentStates}
          selected={selectedPaymentState}
          updateFunc={toggleSelectedState}
        />
        <FlatList
          className="mt-6"
          data={payments.filter(
            (item) => item.paymentState === selectedPaymentState
          )}
          renderItem={({ item }) => (
            <PaymentStatementCard {...item} isListing />
          )}
        />
      </Container>
      <Stack.Screen options={{ title: "School fees Payments" }}></Stack.Screen>
    </>
  );
};

export default ListPaymentsPage;
