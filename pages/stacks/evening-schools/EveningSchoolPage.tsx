import {
  Avatar,
  AvatarGroup,
  AvatarBadge,
  AvatarFallbackText,
  AvatarImage,
} from "@/components/ui/avatar";
import { Star, User } from "lucide-react-native";
import { VStack } from "@/components/ui/vstack";
import { Icon } from "@/components/ui/icon";
import { Text } from "@/components/ui/text";

import { View, FlatList, ScrollView } from "react-native";
import React, { useState } from "react";
import Container from "@/components/Container";
import { Image } from "@/components/ui/image";
import { Redirect, router, Stack, useLocalSearchParams } from "expo-router";
import EveningSchoolCard from "@/components/EveningSchoolCard";
import { Box } from "@/components/ui/box";
import { Heading } from "@/components/ui/heading";
import { HStack } from "@/components/ui/hstack";
import { Button, ButtonText } from "@/components/ui/button";
import {
  Drawer,
  DrawerBackdrop,
  DrawerBody,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
} from "@/components/ui/drawer";
import { useForm } from "react-hook-form";
import Input from "@/components/Input";
import { mockSchools } from "@/constants/mockedData";
import { SafeAreaView } from "react-native-safe-area-context";
const reviews: {
  id: string;
  rating: number;
  user: {
    name: string;
    profilePicture: string;
  };
  text: string;
  time: string;
}[] = [
  {
    id: "12",
    rating: 4.5,
    text: "Proident velit culpa nostrud laboris culpa laborum ipsum exercitation laborum. Elit adipisicing sit amet duis incididunt sint reprehenderit reprehenderit pariatur amet aliquip sint. Laborum adipisicing esse ut aliquip Lorem ex officia dolor ad nulla magna qui consequat sint. Officia quis mollit ut elit tempor voluptate excepteur irure commodo. Enim exercitation pariatur pariatur irure excepteur exercitation aliquip consectetur deserunt ut incididunt qui. Ullamco occaecat dolor duis aute adipisicing nulla. Labore Lorem sit tempor esse esse consequat ad officia officia.",
    time: new Date().toString(),
    user: {
      name: "Kristin Watson",
      profilePicture: "/",
    },
  },
  {
    id: "22",
    rating: 4.5,
    text: "Proident velit culpa nostrud laboris culpa laborum ipsum exercitation laborum. Elit adipisicing sit amet duis incididunt sint reprehenderit reprehenderit pariatur amet aliquip sint. Laborum adipisicing esse ut aliquip Lorem ex officia dolor ad nulla magna qui consequat sint. Officia quis mollit ut elit tempor voluptate excepteur irure commodo. Enim exercitation pariatur pariatur irure excepteur exercitation aliquip consectetur deserunt ut incididunt qui. Ullamco occaecat dolor duis aute adipisicing nulla. Labore Lorem sit tempor esse esse consequat ad officia officia.",
    time: new Date().toString(),
    user: {
      name: "Kristin Watson",
      profilePicture: "/",
    },
  },
];
const EveningSchoolPage = () => {
  const { id } = useLocalSearchParams<{
    id: string;
  }>();
  const [showDrawer, setShowDrawer] = useState(false);
  const { control } = useForm();
  const school = mockSchools.find((item) => item.id === id);

  const toggleDrawer = () => {
    setShowDrawer(!showDrawer);
  };

  if (!school) {
    return <Redirect href={".."} />;
  }
  return (
    <>
      <Container full>
        <Box className=" relative aspect-video">
          <Image
            className="w-full"
            size="full"
            source={{
              uri: school.image,
            }}
            alt="School image"
          />
        </Box>
        <SafeAreaView className="flex-1" edges={["bottom"]}>
          <Container full paddingX>
            <EveningSchoolCard school={school} />
            <ScrollView showsVerticalScrollIndicator={false}>
              <Box>
                <Heading size="sm" className="py-2">
                  About
                </Heading>
                <Text className=" text-typography-600" numberOfLines={5}>
                  {school.about}
                </Text>
              </Box>
              {Boolean(school.gallery.length) && (
                <Box>
                  <Heading size="sm" className="py-2">
                    Gallery
                  </Heading>
                  <FlatList
                    data={school.gallery}
                    renderItem={({ item }) => (
                      <Image
                        source={{
                          uri: item,
                        }}
                        alt="Image gallery"
                      />
                    )}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                  />
                </Box>
              )}
              {Boolean(reviews.length) && (
                <Box>
                  <Heading size="sm" className="py-2">
                    Reviews
                  </Heading>
                  {reviews.map((item) => (
                    <Box key={item.id} className="py-2 gap-2">
                      <HStack
                        space="md"
                        className=" items-start justify-between "
                      >
                        <Avatar size={"md"}>
                          <AvatarFallbackText>
                            {item.user.name}
                          </AvatarFallbackText>
                          <AvatarImage
                            source={{
                              uri: item.user.profilePicture,
                            }}
                          />
                        </Avatar>
                        <Box className="flex-1">
                          <Text bold>{item.user.name}</Text>
                          <Text>
                            {new Date(item.time).getMinutes()} mins ago
                          </Text>
                        </Box>
                        <HStack className=" items-center">
                          <Icon
                            className=" text-secondary-700 fill-secondary-700"
                            as={Star}
                          />
                          <Text>{item.rating}</Text>
                        </HStack>
                      </HStack>
                    </Box>
                  ))}
                </Box>
              )}
              <Box className="py-10">
                <Button
                  className="my-4 rounded-xl"
                  size="xl"
                  onPress={toggleDrawer}
                >
                  <ButtonText>Enroll Now</ButtonText>
                </Button>
              </Box>
            </ScrollView>
          </Container>
        </SafeAreaView>
      </Container>
      {
        //@ts-ignore
        <Drawer
          isOpen={showDrawer}
          onClose={() => {
            setShowDrawer(false);
          }}
          size="sm"
          anchor="bottom"
        >
          <DrawerBackdrop />
          <DrawerContent className="h-[80vh] rounded-t-3  xl" size="lg">
            <DrawerHeader>
              <Heading size="lg">
                Enter your details to enroll in Evening Tutorial
              </Heading>
            </DrawerHeader>
            <DrawerBody className=" flex-1 ">
              <Input
                control={control}
                name="name"
                type={{
                  inputType: "text",
                  placeholder: "Enter your first name and surname",
                }}
                label="Full name"
              />
              <Input
                control={control}
                name="phone"
                type={{
                  inputType: "text",
                  placeholder: "Enter your phone",
                }}
                label="Phone number"
              />
              <Input
                control={control}
                name="address"
                type={{
                  inputType: "text",
                  placeholder: "Enter your address",
                }}
                label="Address"
              />
              <Input
                control={control}
                name="education"
                type={{
                  inputType: "dropDown",
                  placeholder: "Highest level of education",
                  options: [{ displayText: "O Level", value: "O Level" }],
                }}
                label="Education Background"
              />
              <Input
                control={control}
                name="class"
                type={{
                  inputType: "dropDown",
                  placeholder: "Select program of interest",
                  options: [{ displayText: "O Level", value: "O Level" }],
                }}
                label="Class/Grade"
              />
            </DrawerBody>
            <DrawerFooter className="py-4">
              <Button
                size="lg"
                onPress={() => {
                  setShowDrawer(false);
                  router.push("/stacks/evening-schools/payments");
                }}
                className="flex-1"
              >
                <ButtonText>Continue to Payment</ButtonText>
              </Button>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      }
      <Stack.Screen options={{ title: "Evening School" }} />
    </>
  );
};
export default EveningSchoolPage;
