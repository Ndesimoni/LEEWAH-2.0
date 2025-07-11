import { ScrollView, TouchableOpacity, View } from "react-native";
import React, { useState } from "react";
import { HStack } from "@/components/ui/hstack";
import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import Container from "@/components/Container";
import { Divider } from "@/components/ui/divider";
import { VStack } from "@/components/ui/vstack";
import { useForm } from "react-hook-form";
import Input from "@/components/Input";
import { Button, ButtonText } from "@/components/ui/button";
import { Stack } from "expo-router";
import { Pressable } from "@/components/ui/pressable";
import { Icon } from "@/components/ui/icon";
import { ChevronDown } from "lucide-react-native";
import Animated, { ZoomInDown, ZoomOutDown } from "react-native-reanimated";

const AddStudentPage = () => {
  const {
    control,
    formState: { errors },
  } = useForm();

  return (
    <Container full paddingX>
      <HStack className="relative items-center justify-between">
        <Box className="w-full  h-full absolute justify-center">
          <Divider />
        </Box>
        <Box className=" items-center p-1 bg-background-100">
          <Box className=" aspect-square p-1 border border-primary-500 border-dashed rounded-full w-4">
            <Box className=" w-full h-full rounded-full bg-primary-500"></Box>
          </Box>
          <Text size="sm">Child Bio</Text>
        </Box>
        <Box className=" items-center p-1 bg-background-100">
          <Box className=" aspect-square p-1 border border-primary-500 border-dashed rounded-full w-4">
            <Box className=" w-full h-full rounded-full bg-primary-500"></Box>
          </Box>
          <Text size="sm">Education</Text>
        </Box>
        <Box className=" items-center p-1 bg-background-100">
          <Box className=" aspect-square p-1 border border-primary-500 border-dashed rounded-full w-4">
            <Box className=" w-full h-full rounded-full bg-primary-500"></Box>
          </Box>
          <Text size="sm">Image</Text>
        </Box>
      </HStack>
      <ScrollView>
        <VStack space="md" className=" py-4">
          <Input
            control={control}
            name="firstName"
            type={{
              inputType: "text",
              placeholder: "Enter child's first name",
            }}
            label="First name"
            errors={errors}
          />
          <Input
            control={control}
            name="lastName"
            type={{ inputType: "text", placeholder: "Enter child's last name" }}
            label="Last name"
            errors={errors}
          />
          <Input
            control={control}
            name="gender"
            type={{
              inputType: "dropDown",
              placeholder: "Select gender",

              options: [
                { value: "male", displayText: "Male" },
                { value: "female", displayText: "Female" },
              ],
            }}
            label="Gender"
            errors={errors}
          />
          <Box className=" gap-2">
            <Text size="lg" className="font-medium">
              Date of birth
            </Text>
            <HStack space="md" className="w-full ">
              <Box style={{ flex: 1 }}>
                <Input
                  control={control}
                  name="day"
                  type={{
                    inputType: "dropDown",
                    placeholder: "Day",

                    options: [
                      { value: "1", displayText: "01" },
                      { value: "2", displayText: "02" },
                    ],
                  }}
                  errors={errors}
                />
              </Box>
              <Box style={{ flex: 1 }}>
                <Input
                  control={control}
                  name="month"
                  type={{
                    inputType: "dropDown",
                    placeholder: "Month",

                    options: [
                      { value: "1", displayText: "01" },
                      { value: "2", displayText: "02" },
                    ],
                  }}
                  errors={errors}
                />
              </Box>
              <Box style={{ flex: 1 }}>
                <Input
                  control={control}
                  name="year"
                  type={{
                    inputType: "dropDown",
                    placeholder: "Year",

                    options: [
                      { value: "2024", displayText: "2024" },
                      { value: "2025", displayText: "2025" },
                    ],
                  }}
                  errors={errors}
                />
              </Box>
            </HStack>
          </Box>
        </VStack>
        <Button size="lg" className=" rounded-lg z-0">
          <ButtonText>Create account</ButtonText>
        </Button>
      </ScrollView>
      <Stack.Screen
        options={{
          title: "Add a child",
        }}
      />
    </Container>
  );
};

export default AddStudentPage;
