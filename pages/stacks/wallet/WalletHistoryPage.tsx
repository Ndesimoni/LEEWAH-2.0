import { FlatList, View } from "react-native";
import React, { useState } from "react";
import Container from "@/components/Container";
import GroupToggleButtons from "@/components/GroupToggleButtons";
import { HStack } from "@/components/ui/hstack";
import { Avatar, AvatarFallbackText } from "@/components/ui/avatar";
import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import { currency } from "@/constants";
import { paymentHistoryT } from "@/types";
import WalletHistoryCard from "@/components/WalletHistoryCard";
import { Divider } from "@/components/ui/divider";
import { Stack } from "expo-router";

const tabs = ["Credits", "Payments"] as const;

export const paymentHistories: paymentHistoryT[] = [
  {
    id: "01",
    title: "Past Question",
    date: new Date().toString(),
    amount: 100,
  },
  {
    id: "02",
    title: "ABC School Fee",
    date: new Date().toString(),
    amount: 10500,
  },
  {
    id: "03",
    title: "Wallet funding",
    date: new Date().toString(),
    amount: 100,
    fundingMode: "card",
  },
  {
    id: "04",
    title: "Wallet funding",
    date: new Date().toString(),
    amount: 10500,
    fundingMode: "momo",
  },
];

const WalletHistoryPage = () => {
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>("Credits");
  return (
    <Container full paddingX paddingY>
      <GroupToggleButtons
        options={tabs}
        selected={activeTab}
        updateFunc={(value) => {
          setActiveTab(value);
        }}
      />
      <FlatList
        className="py-4"
        data={paymentHistories.filter((item) => {
          return activeTab === "Credits" ? item.fundingMode : !item.fundingMode;
        })}
        renderItem={({ item }) => <WalletHistoryCard {...item} />}
        ItemSeparatorComponent={() => (
          <Box className=" py-2">
            <Divider />
          </Box>
        )}
      />
      <Stack.Screen options={{ title: "Wallet History" }} />
    </Container>
  );
};

export default WalletHistoryPage;
