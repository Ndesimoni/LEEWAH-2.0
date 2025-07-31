import { Image } from "@/components/ui/image";

import { FlatList, Pressable } from "react-native";
import React, { useState } from "react";
import Container from "@/components/Container";
import Input from "@/components/Input";
import { useForm } from "react-hook-form";
import { MapPin, Search, Star } from "lucide-react-native";
import { HStack } from "@/components/ui/hstack";
import { VStack } from "@/components/ui/vstack";
import { Box } from "@/components/ui/box";
import { Icon } from "@/components/ui/icon";
import { Text } from "@/components/ui/text";
import { schoolT } from "@/types";
import { Link, Stack } from "expo-router";
import EveningSchoolCard from "@/components/EveningSchoolCard";

export const schools: schoolT[] = [
  {
    id: "1234",
    name: "Yaounde Evening School",
    location: "Yaounde, Cameroon",
    about:
      "Aliquip ex pariatur in ullamco do anim. Do incididunt magna minim occaecat quis dolore commodo consectetur irure id sint laborum minim. Mollit excepteur nisi est veniam sit esse amet consequat veniam quis qui. Sunt culpa amet qui esse cupidatat commodo aliqua. Dolor aute ex amet nisi sunt sint proident. Cillum aliquip ipsum sint ut ea voluptate laborum minim velit laborum ex.",
    rating: 4.5,
    gallery: [],
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80",
    tags: ["BECE", "A Level", "Literacy"],
  },
  {
    id: "1233",
    name: "Bamenda Evening School",
    location: "Bamenda, Cameroon",
    about:
      "Aliquip ex pariatur in ullamco do anim. Do incididunt magna minim occaecat quis dolore commodo consectetur irure id sint laborum minim. Mollit excepteur nisi est veniam sit esse amet consequat veniam quis qui. Sunt culpa amet qui esse cupidatat commodo aliqua. Dolor aute ex amet nisi sunt sint proident. Cillum aliquip ipsum sint ut ea voluptate laborum minim velit laborum ex.",
    rating: 4.5,
    gallery: [],
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80",
    tags: ["BECE", "A Level", "Literacy"],
  },
  {
    id: "1237",
    name: "Douala Evening School",
    location: "Douala, Cameroon",
    about:
      "Aliquip ex pariatur in ullamco do anim. Do incididunt magna minim occaecat quis dolore commodo consectetur irure id sint laborum minim. Mollit excepteur nisi est veniam sit esse amet consequat veniam quis qui. Sunt culpa amet qui esse cupidatat commodo aliqua. Dolor aute ex amet nisi sunt sint proident. Cillum aliquip ipsum sint ut ea voluptate laborum minim velit laborum ex.",
    rating: 4.5,
    gallery: [],
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80",
    tags: ["BECE", "A Level", "Literacy"],
  },
];

const EveningSchoolsListPage = () => {
  const { control } = useForm();

  return (
    <Container full paddingX>
      <Box className=" pb-4 border-b border-typography-200">
        <Input
          control={control}
          name="search"
          type={{
            inputType: "text",
            placeholder: "Search",
            leftIcon: Search,
          }}
        />
      </Box>

      <FlatList
        data={schools}
        renderItem={({ item }) => (
          <Link href={`/stacks/evening-schools/info?id=${item.id}`} asChild>
            <Pressable className="w-full">
              <EveningSchoolCard school={item} withImage />
            </Pressable>
          </Link>
        )}
      />
      <Stack.Screen options={{ title: "Evening Schools" }} />
    </Container>
  );
};
export default EveningSchoolsListPage;
