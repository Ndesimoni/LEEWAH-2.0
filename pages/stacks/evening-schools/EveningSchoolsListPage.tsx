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
import { mockSchools } from "@/constants/mockedData";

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
        data={mockSchools}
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
