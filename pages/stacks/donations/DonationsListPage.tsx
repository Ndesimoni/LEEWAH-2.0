import { View, FlatList } from "react-native";
import React, { useState } from "react";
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
import { Stack } from "expo-router";

const tabs = ["All Donations", "Past Success Stories"] as const;
export const campaigns: donationsCampaignT[] = [
  {
    id: "01",
    image: demoProfileImage,
    title: "Sarah, grade     1",
    description:
      "Sit laboris laborum excepteur laborum cillum sit magna dolore amet magna. Exercitation in id do do mollit duis consequat. Laborum adipisicing reprehenderit adipisicing ex. Eiusmod cillum ad elit aute ad velit cillum. Fugiat nostrud non eu ullamco tempor culpa est eiusmod occaecat ipsum ut officia excepteur laboris. Ullamco sit quis amet magna reprehenderit proident.",
    endDate: new Date().toString(),
    amountTargeted: 10000,
    amountReceived: 4500,
    category: "urgent",
    story: [
      {
        heading: "Background",
        paragraphs: [
          "Do mollit anim ipsum veniam aliqua nostrud fugiat dolor consequat. Nostrud mollit eiusmod commodo sit irure voluptate dolor ipsum velit labore ipsum do. Velit aliquip Lorem labore dolor nisi adipisicing officia deserunt culpa. Id amet do veniam ea veniam occaecat velit et ipsum laborum sint qui voluptate est.",
          "Do mollit anim ipsum veniam aliqua nostrud fugiat dolor consequat. Nostrud mollit eiusmod commodo sit irure voluptate dolor ipsum velit labore ipsum do. Velit aliquip Lorem labore dolor nisi adipisicing officia deserunt culpa. Id amet do veniam ea veniam occaecat velit et ipsum laborum sint qui voluptate est.",
          "Do mollit anim ipsum veniam aliqua nostrud fugiat dolor consequat. Nostrud mollit eiusmod commodo sit irure voluptate dolor ipsum velit labore ipsum do. Velit aliquip Lorem labore dolor nisi adipisicing officia deserunt culpa. Id amet do veniam ea veniam occaecat velit et ipsum laborum sint qui voluptate est.",
        ],
      },
    ],
  },
  {
    id: "02",
    image: demoProfileImage,
    title: "Alex, grade 5",
    description:
      "Sit laboris laborum excepteur laborum cillum sit magna dolore amet magna. Exercitation in id do do mollit duis consequat. Laborum adipisicing reprehenderit adipisicing ex. Eiusmod cillum ad elit aute ad velit cillum. Fugiat nostrud non eu ullamco tempor culpa est eiusmod occaecat ipsum ut officia excepteur laboris. Ullamco sit quis amet magna reprehenderit proident.",
    endDate: new Date().toString(),
    amountTargeted: 10000,
    amountReceived: 4500,
    category: "urgent",
    story: [
      {
        heading: "Background",
        paragraphs: [
          "Do mollit anim ipsum veniam aliqua nostrud fugiat dolor consequat. Nostrud mollit eiusmod commodo sit irure voluptate dolor ipsum velit labore ipsum do. Velit aliquip Lorem labore dolor nisi adipisicing officia deserunt culpa. Id amet do veniam ea veniam occaecat velit et ipsum laborum sint qui voluptate est.",
          "Do mollit anim ipsum veniam aliqua nostrud fugiat dolor consequat. Nostrud mollit eiusmod commodo sit irure voluptate dolor ipsum velit labore ipsum do. Velit aliquip Lorem labore dolor nisi adipisicing officia deserunt culpa. Id amet do veniam ea veniam occaecat velit et ipsum laborum sint qui voluptate est.",
          "Do mollit anim ipsum veniam aliqua nostrud fugiat dolor consequat. Nostrud mollit eiusmod commodo sit irure voluptate dolor ipsum velit labore ipsum do. Velit aliquip Lorem labore dolor nisi adipisicing officia deserunt culpa. Id amet do veniam ea veniam occaecat velit et ipsum laborum sint qui voluptate est.",
        ],
      },
    ],
  },
  {
    id: "03",
    image: demoProfileImage,
    title: "School science lab",
    description:
      "Sit laboris laborum excepteur laborum cillum sit magna dolore amet magna. Exercitation in id do do mollit duis consequat. Laborum adipisicing reprehenderit adipisicing ex. Eiusmod cillum ad elit aute ad velit cillum. Fugiat nostrud non eu ullamco tempor culpa est eiusmod occaecat ipsum ut officia excepteur laboris. Ullamco sit quis amet magna reprehenderit proident.",
    endDate: new Date().toString(),
    amountTargeted: 10000,
    amountReceived: 4500,
    category: "school",
    story: [
      {
        heading: "Background",
        paragraphs: [
          "Do mollit anim ipsum veniam aliqua nostrud fugiat dolor consequat. Nostrud mollit eiusmod commodo sit irure voluptate dolor ipsum velit labore ipsum do. Velit aliquip Lorem labore dolor nisi adipisicing officia deserunt culpa. Id amet do veniam ea veniam occaecat velit et ipsum laborum sint qui voluptate est.",
          "Do mollit anim ipsum veniam aliqua nostrud fugiat dolor consequat. Nostrud mollit eiusmod commodo sit irure voluptate dolor ipsum velit labore ipsum do. Velit aliquip Lorem labore dolor nisi adipisicing officia deserunt culpa. Id amet do veniam ea veniam occaecat velit et ipsum laborum sint qui voluptate est.",
          "Do mollit anim ipsum veniam aliqua nostrud fugiat dolor consequat. Nostrud mollit eiusmod commodo sit irure voluptate dolor ipsum velit labore ipsum do. Velit aliquip Lorem labore dolor nisi adipisicing officia deserunt culpa. Id amet do veniam ea veniam occaecat velit et ipsum laborum sint qui voluptate est.",
        ],
      },
    ],
  },
];
const listData: ["", ...donationsCampaignT[]] = ["", ...campaigns];

const DonationsListPage = () => {
  const [activeTab, setActiveTab] =
    useState<(typeof tabs)[number]>("All Donations");
  const [currentCatgory, setCurrentCatgory] =
    useState<donationsCampaignT["category"]>("urgent");

  const { control } = useForm();

  return (
    <Container className=" gap-4" full>
      <FlatList
        data={listData.filter((item) =>
          typeof item === "string" ? true : item.category === currentCatgory
        )}
        renderItem={({ item }) => (
          <>
            {typeof item !== "string" ? (
              <Container paddingX>
                <DonationCampaignCard
                  {...item}
                  fullDescription={activeTab === "Past Success Stories"}
                  paid={activeTab === "Past Success Stories"}
                />
              </Container>
            ) : (
              <Box className="py-4 gap-4 bg-background-100">
                <Container paddingX>
                  <GroupToggleButtons
                    options={tabs}
                    selected={activeTab}
                    updateFunc={(value) => {
                      setActiveTab(value);
                    }}
                  />
                </Container>
                <FlatList
                  data={donationCategories}
                  showsHorizontalScrollIndicator={false}
                  renderItem={({ item }) => (
                    <Box className="">
                      <Button
                        variant="outline"
                        className={`rounded-2xl ${
                          currentCatgory === item
                            ? "border-primary-500"
                            : "border-typography-500"
                        }`}
                        onPress={() => {
                          setCurrentCatgory(item);
                        }}
                      >
                        <ButtonText
                          className={`${
                            currentCatgory === item
                              ? "text-primary-500 font-bold"
                              : "text-typography-500"
                          }`}
                        >
                          {item}
                        </ButtonText>
                      </Button>
                    </Box>
                  )}
                  ItemSeparatorComponent={() => <Box className="w-2"></Box>}
                  ListHeaderComponent={() => <Box className="w-5"></Box>}
                  ListFooterComponent={() => <Box className="w-5"></Box>}
                  horizontal
                />
              </Box>
            )}
          </>
        )}
        ListHeaderComponent={() => (
          <Container paddingX className="gap-4">
            <Box className="relative overflow-hidden p-6 gap-2 rounded-2xl bg-primary-300">
              <LinearGradient
                colors={["#400244", "#050014"]}
                start={{ x: 0, y: 0.5 }}
                style={{ position: "absolute", inset: 0 }}
              />
              <Center className=" gap-2">
                <Box className="w-2/3">
                  <Heading className=" text-center text-typography-50">
                    Support a Student's Education
                  </Heading>
                </Box>
                <Text className=" text-center text-typography-50">
                  Make a difference by helping students stay in school and
                  achieve their dreams through your generous support.
                </Text>
              </Center>
            </Box>
            <Input
              control={control}
              name="search"
              type={{
                inputType: "text",
                placeholder: "Search",
                leftIcon: Search,
              }}
            />
          </Container>
        )}
        stickyHeaderIndices={[1]}
        ItemSeparatorComponent={() => <Box className="py-2"></Box>}
      />
      <Stack.Screen options={{ title: "Donation campaigns" }} />
    </Container>
  );
};

export default DonationsListPage;
