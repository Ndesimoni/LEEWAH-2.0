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
import { router, Stack } from "expo-router";
import { Icon } from "@/components/ui/icon";
import { Check } from "lucide-react-native";
import { Center } from "@/components/ui/center";
import TransparentCameraIcon from "@/assets/images/camera-transparent.svg";
import { ImagePickerAsset } from "expo-image-picker";
import { fakeRequest, getImageFromGallery } from "@/utils";
import { Image } from "@/components/ui/image";
import { Pressable } from "@/components/ui/pressable";
import { LinearGradient } from "expo-linear-gradient";
import { ButtonWithSubmit } from "@/components/hoc/ButtonWithSubmit";
import { useToast } from "@/components/ui/toast";
import { useToastContext } from "@/components/context/ToastContextProvider";

const stages = ["Child Bio", "Education", "Image"];

const AddStudentPage = () => {
  const [stage, setStage] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [image, setImage] = useState<ImagePickerAsset>();
  const formOne = useForm();
  const formTwo = useForm();
  const toast = useToastContext();

  async function submit() {
    setIsSubmitting(true);
    const data = { ...formOne.getValues(), ...formOne.getValues() };
    console.log(data);

    await fakeRequest();
    setIsSubmitting(false);
    toast.show({ message: "Profile created successfully" });
    router.dismissAll();
    router.replace("/tabs");
  }

  async function pickImage() {
    const res = await getImageFromGallery();
    res && setImage(res);
  }

  return (
    <>
      <Container full paddingX>
        <HStack className="relative items-center justify-between">
          <Box className="w-full  h-full absolute justify-center">
            <Divider />
          </Box>
          {stages.map((item, index) => (
            <Box key={item} className=" items-center p-1 bg-background-100">
              {index < stage ? (
                <Box className=" aspect-square p-1 bg-primary-500 rounded-full w-6">
                  <Icon className="text-primary-50 w-4 h-4 " as={Check} />
                </Box>
              ) : index === stage ? (
                <Box className=" aspect-square p-1 border-primary-500 border border-dashed rounded-full w-6">
                  <Box
                    className=" w-full h-full  bg-primary-500"
                    style={{ borderRadius: "100%" }}
                  ></Box>
                </Box>
              ) : (
                <Box className=" aspect-square p-1 border border-typography-200 rounded-full w-6">
                  <Box className=" w-full h-full rounded-full "></Box>
                </Box>
              )}
              <Text size="sm">{item}</Text>
            </Box>
          ))}
        </HStack>
        <ScrollView className="py-4">
          {stage === 0 ? (
            <VStack space="md" className=" py-4">
              <Input
                control={formOne.control}
                name="firstName"
                type={{
                  inputType: "text",
                  placeholder: "Enter child's first name",
                }}
                label="First name"
                errors={formOne.formState.errors}
              />
              <Input
                control={formOne.control}
                name="lastName"
                type={{
                  inputType: "text",
                  placeholder: "Enter child's last name",
                }}
                label="Last name"
                errors={formOne.formState.errors}
              />
              <Input
                control={formOne.control}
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
                errors={formOne.formState.errors}
              />
              <Box className=" gap-2">
                <Text size="lg" className="font-medium">
                  Date of birth
                </Text>
                <HStack space="md" className="w-full ">
                  <Box style={{ flex: 1 }}>
                    <Input
                      control={formOne.control}
                      name="day"
                      type={{
                        inputType: "dropDown",
                        placeholder: "Day",

                        options: [
                          { value: "1", displayText: "01" },
                          { value: "2", displayText: "02" },
                        ],
                      }}
                      errors={formOne.formState.errors}
                    />
                  </Box>
                  <Box style={{ flex: 1 }}>
                    <Input
                      control={formOne.control}
                      name="month"
                      type={{
                        inputType: "dropDown",
                        placeholder: "Month",

                        options: [
                          { value: "1", displayText: "01" },
                          { value: "2", displayText: "02" },
                        ],
                      }}
                      errors={formOne.formState.errors}
                    />
                  </Box>
                  <Box style={{ flex: 1 }}>
                    <Input
                      control={formOne.control}
                      name="year"
                      type={{
                        inputType: "dropDown",
                        placeholder: "Year",

                        options: [
                          { value: "2024", displayText: "2024" },
                          { value: "2025", displayText: "2025" },
                        ],
                      }}
                      errors={formOne.formState.errors}
                    />
                  </Box>
                </HStack>
              </Box>
            </VStack>
          ) : stage === 1 ? (
            <VStack space="md" className=" py-4">
              <Input
                control={formTwo.control}
                name="category"
                type={{
                  inputType: "dropDown",
                  placeholder: "Select school category",
                  options: [
                    { value: "Primary school", displayText: "Primary school" },
                    {
                      value: "Secondary school",
                      displayText: "Secondary school",
                    },
                  ],
                }}
                label="School category"
                errors={formTwo.formState.errors}
                setvalue={formTwo.setValue}
              />

              <Input
                control={formTwo.control}
                name="region"
                type={{
                  inputType: "dropDown",
                  placeholder: "Select region",
                  options: [
                    { value: "nw", displayText: "North West" },
                    { value: "sw", displayText: "South West" },
                  ],
                }}
                label="Region/Province"
                errors={formTwo.formState.errors}
                setvalue={formTwo.setValue}
              />

              <Input
                control={formTwo.control}
                name="schoolName"
                type={{
                  inputType: "text",
                  placeholder: "Enter school name",
                }}
                label="School Name"
                errors={formTwo.formState.errors}
              />

              <Input
                control={formTwo.control}
                name="grade"
                type={{
                  inputType: "dropDown",
                  placeholder: "Select class/grade",
                  options: [
                    { value: "grade one", displayText: "Grade one" },
                    { value: "grade two", displayText: "Grade two" },
                  ],
                }}
                label="Class/Grade"
                errors={formTwo.formState.errors}
              />

              <Input
                control={formTwo.control}
                name="studentId"
                type={{
                  inputType: "text",
                  placeholder: "Enter identification number",
                }}
                label="Student Id number"
                errors={formTwo.formState.errors}
              />
            </VStack>
          ) : (
            <Box>
              <Pressable
                className="h-[50vh] rounded-xl overflow-hidden relative p-1 w-full"
                onPress={() => {
                  !image && pickImage();
                }}
              >
                {!image ? (
                  <>
                    <LinearGradient
                      // Background Linear Gradient
                      colors={["#F9C58D", "#60EFFF"]}
                      style={{
                        inset: 0,
                        position: "absolute",
                      }}
                      start={{ x: 0, y: 0.3 }}
                    />
                    <Center className="w-full h-full bg-background-100 rounded-md border">
                      <TransparentCameraIcon />
                      <Text>Click to add Image or take a selfie</Text>
                    </Center>
                  </>
                ) : (
                  <Image
                    className=" rounded-xl"
                    size="full"
                    source={{ uri: image.uri }}
                  />
                )}
              </Pressable>

              <Button
                className="mt-6 mb-12"
                variant="outline"
                isDisabled={image === undefined}
              >
                <ButtonText>Change Image</ButtonText>
              </Button>
            </Box>
          )}
          <ButtonWithSubmit
            size="lg"
            className=" rounded-lg "
            isSubmitting={isSubmitting}
            onPress={() => {
              if (stage != stages.length - 1) {
                setStage(stage + 1);
              } else {
                submit();
              }
            }}
          >
            <ButtonText>
              {stage === stages.length - 1 ? "Create account" : "Next"}
            </ButtonText>
          </ButtonWithSubmit>
        </ScrollView>
        <Stack.Screen
          options={{
            title: "Add a child",
          }}
        />
      </Container>
      <Stack.Screen options={{ title: "Add A Child" }}></Stack.Screen>
    </>
  );
};

export default AddStudentPage;
