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
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";

import { FlatList, View } from "react-native";
import React from "react";
import Container from "@/components/Container";
import { useForm } from "react-hook-form";
import Input from "@/components/Input";
import { Search } from "lucide-react-native";
import { Box } from "@/components/ui/box";
import { Pressable } from "@/components/ui/pressable";
import { HStack } from "@/components/ui/hstack";
import { tutorT } from "@/types";
import { demoProfileImage } from "@/constants";

import TutorCard from "@/components/TutorCard";
import { Stack } from "expo-router";

export const tutors: tutorT[] = [
  {
    id: "01",
    tutorName: "Grace manseh",
    certification: "B.Edu Infant Education",
    experience: 5,
    tutorPicture: demoProfileImage,
    rating: 4.5,
    subjects: ["Mathematics", "English", "Science"],
    about:
      "Lorem ullamco sint consequat magna sunt sunt ex exercitation excepteur. Nostrud voluptate cillum ex proident exercitation mollit ad laborum qui. Veniam ad cupidatat deserunt excepteur eu. Culpa ea amet sunt non. Quis aliqua quis excepteur reprehenderit fugiat excepteur eiusmod sint ut in adipisicing.",
  },
  {
    id: "02",
    tutorName: "Alex manseh",
    certification: "B.Edu Secondary Education",
    experience: 2,
    tutorPicture: demoProfileImage,
    rating: 5.0,
    subjects: ["Physics", "Biology", "Science"],
    about:
      "Lorem ullamco sint consequat magna sunt sunt ex exercitation excepteur. Nostrud voluptate cillum ex proident exercitation mollit ad laborum qui. Veniam ad cupidatat deserunt excepteur eu. Culpa ea amet sunt non. Quis aliqua quis excepteur reprehenderit fugiat excepteur eiusmod sint ut in adipisicing.",
  },
];

const TutorsListPage = () => {
  const { control } = useForm();
  return (
    <Container className=" gap-4" full paddingX paddingY>
      <Input
        control={control}
        name="search"
        type={{
          inputType: "text",
          placeholder: "Search",
          leftIcon: Search,
        }}
      />
      <FlatList
        data={tutors}
        renderItem={({ item }) => <TutorCard key={item.id} {...item} />}
        ItemSeparatorComponent={() => <Box className="py-2"></Box>}
      />
      <Stack.Screen options={{ title: "Find a tutor" }} />
    </Container>
  );
};
export default TutorsListPage;
