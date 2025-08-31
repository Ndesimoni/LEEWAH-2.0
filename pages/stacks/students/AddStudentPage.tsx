import { ScrollView, TouchableOpacity, View } from "react-native";
import React, { useEffect, useRef, useState } from "react";
import { HStack } from "@/components/ui/hstack";
import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import Container from "@/components/Container";
import { Divider } from "@/components/ui/divider";
import { VStack } from "@/components/ui/vstack";
import { useForm } from "react-hook-form";
import Input from "@/components/Input";
import { Button, ButtonText } from "@/components/ui/button";
import { router, Stack, useLocalSearchParams } from "expo-router";
import { Icon } from "@/components/ui/icon";
import { Check } from "lucide-react-native";
import { Center } from "@/components/ui/center";
import TransparentCameraIcon from "@/assets/images/camera-transparent.svg";
import { ImagePickerAsset } from "expo-image-picker";
import {
  fakeRequest,
  getImageFromGallery,
  handleSubmitErrorHandler,
} from "@/utils";
import { Image } from "@/components/ui/image";
import { Pressable } from "@/components/ui/pressable";
import { LinearGradient } from "expo-linear-gradient";
import { ButtonWithSubmit } from "@/components/hoc/ButtonWithSubmit";
import { useToast } from "@/components/ui/toast";
import { useToastContext } from "@/components/context/ToastContextProvider";
import { zodResolver } from "@hookform/resolvers/zod";
import { schoolSchema, userSchema } from "@/schemas";
import { z } from "zod";
import { StackBackButton } from "@/app/stacks/_layout";
import { KeyboardAvoidingView } from "react-native";
import { grades, regions, schoolCategories } from "@/constants";
import _ from "lodash";
import { schoolT, userT } from "@/types";
import { mockSchools, mockUsers } from "@/constants/mockedData";
import { Card } from "@/components/ui/card";
import { Heading } from "@/components/ui/heading";

const stages = ["Child Bio", "Education", "Image"];

const formOneSchema = userSchema
  .required({ gender: true })
  .pick({ name: true, gender: true })
  .merge(
    z.object({
      dob: z.object({ day: z.string(), month: z.string(), year: z.string() }),
    })
  );

const formTwoSchema = userSchema
  .pick({ student: true, school: true })
  .merge(schoolSchema.pick({ region: true, category: true, name: true }));

const AddStudentPage = () => {
  const { stage, stagesData } = useLocalSearchParams<{
    stage?: string;
    stagesData?: string;
  }>();
  const stageNumber = !stage ? 0 : parseInt(stage);
  const parsedStageData = JSON.parse(stagesData || JSON.stringify({}));

  return (
    <>
      <KeyboardAvoidingView
        behavior="padding"
        keyboardVerticalOffset={0}
        className=" flex-1"
      >
        <Container full paddingX>
          <HStack className="relative items-center justify-between">
            <Box className="w-full  h-full absolute justify-center">
              <Divider />
            </Box>
            {stages.map((item, index) => (
              <Box key={item} className=" items-center p-1 bg-background-100">
                {index < stageNumber ? (
                  <Box className=" aspect-square p-1 bg-primary-500 rounded-full w-6">
                    <Icon className="text-primary-50 w-4 h-4 " as={Check} />
                  </Box>
                ) : index === stageNumber ? (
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

          <ScrollView className="py-4" showsVerticalScrollIndicator={false}>
            {stageNumber === 0 ? (
              <StageOne
                nextFunc={(data) => {
                  router.push({
                    pathname: `./1`,
                    params: {
                      stagesData: JSON.stringify({
                        ...data,
                        ...parsedStageData,
                      }),
                    },
                  });
                }}
              />
            ) : stageNumber === 1 ? (
              <StageTwo
                nextFunc={(data) => {
                  router.push({
                    pathname: `./2`,
                    params: {
                      stagesData: JSON.stringify({
                        ...data,
                        ...parsedStageData,
                      }),
                    },
                  });
                }}
              />
            ) : (
              <StageThree stagesData={parsedStageData} />
            )}
          </ScrollView>
        </Container>
      </KeyboardAvoidingView>
      <Stack.Screen
        options={{
          title: "Add A Child",
        }}
      ></Stack.Screen>
    </>
  );
};

const StageOne = ({
  nextFunc,
}: {
  nextFunc(data: Record<string, any>): void;
}) => {
  const formOne = useForm({ resolver: zodResolver(formOneSchema) });

  return (
    <>
      <VStack space="md" className=" py-4">
        <Input
          control={formOne.control}
          name="name"
          type={{
            inputType: "text",
            placeholder: "Enter child's full name",
          }}
          label="Full Name"
          errors={formOne.formState.errors}
        />

        <Input
          control={formOne.control}
          name="gender"
          type={{
            inputType: "dropDown",
            placeholder: "Select gender",

            options: [
              { value: "m", displayText: "Male" },
              { value: "f", displayText: "Female" },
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
                name="dob.day"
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
                name="dob.month"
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
                name="dob.year"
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
      <Button
        size="lg"
        className=" rounded-lg "
        onPress={async () => {
          let failed = false;

          await formOne.handleSubmit(
            () => {},
            (e) => {
              handleSubmitErrorHandler(e);
              failed = true;
            }
          )();

          if (failed) return;
          nextFunc({ ...formOne.getValues() });
        }}
      >
        <ButtonText>{"Next"}</ButtonText>
      </Button>
    </>
  );
};

const StageTwo = ({
  nextFunc,
}: {
  nextFunc(data: Record<string, any>): void;
}) => {
  const swapping = useRef(false);
  const formTwo = useForm({ resolver: zodResolver(formTwoSchema) });
  const [school, setSchool] = useState<schoolT>();
  const region = formTwo.watch("region");
  const category = formTwo.watch("category");
  const schoolName = formTwo.watch("name");
  const schools = mockSchools.filter(
    (item) =>
      item.region.toLowerCase() === region?.toLowerCase() &&
      item.category.toLowerCase() === category?.toLowerCase() &&
      item.name.toLowerCase().includes(schoolName?.toLowerCase())
  );
  const grades = school?.grades ?? [];

  useEffect(() => {
    if (school) {
      setSchool(undefined);
      formTwo.resetField("student.grade", undefined);
      formTwo.resetField("school", undefined);
    }
  }, [schoolName]);

  useEffect(() => {
    if (school) {
      formTwo.setValue("school", school.id);
    }
  }, [school]);

  return (
    <>
      <VStack space="md" className=" py-4">
        <Input
          control={formTwo.control}
          name="category"
          type={{
            inputType: "dropDown",
            placeholder: "Select school category",
            options: schoolCategories.map((item) => ({
              value: item,
              displayText: _.startCase(item),
            })),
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
            options: regions.map((item) => ({
              value: item,
              displayText: _.startCase(item),
            })),
          }}
          label="Region/Province"
          errors={formTwo.formState.errors}
          setvalue={formTwo.setValue}
        />

        <Input
          control={formTwo.control}
          name="name"
          type={{
            inputType: "text",
            placeholder: "Enter school name",
          }}
          label="School Name"
          errors={formTwo.formState.errors}
        />
        {Boolean(!school && category && region && schools.length) && (
          <Card
            className=" border border-primary-100 rounded-xl p-4 "
            variant="elevated"
          >
            <Heading size="sm">Select School</Heading>
            {schools.map((item) => (
              <TouchableOpacity
                key={item.id}
                className=" border-y py-2 border-primary-100"
                onPress={() => {
                  swapping.current = true;
                  formTwo.setValue("name", item.name);
                  setTimeout(() => {
                    setSchool(item);
                  }, 1200);
                }}
              >
                <Text>{item.name}</Text>
              </TouchableOpacity>
            ))}
          </Card>
        )}

        <Input
          control={formTwo.control}
          name="student.grade"
          type={{
            inputType: "dropDown",
            placeholder: "Select class/grade",
            options: grades.map((item) => ({
              value: item.name,
              displayText: _.startCase(item.name),
            })),
          }}
          label="Class/Grade"
          errors={formTwo.formState.errors}
        />

        <Input
          control={formTwo.control}
          name="student.id"
          type={{
            inputType: "text",
            placeholder: "Enter identification number",
          }}
          label="Student Id number"
          errors={formTwo.formState.errors}
        />
      </VStack>
      <Button
        size="lg"
        className=" rounded-lg "
        onPress={async () => {
          let failed = false;
          console.log(formTwo.getValues());

          await formTwo.handleSubmit(
            (data) => {
              console.log("1", { data });
            },
            (e) => {
              handleSubmitErrorHandler(e);
              failed = true;
            }
          )();

          if (failed) return;
          const { name, category, region, ...res } = formTwo.getValues();
          nextFunc(res);
        }}
      >
        <ButtonText>{"Next"}</ButtonText>
      </Button>
    </>
  );
};

const StageThree = ({ stagesData }: { stagesData: Record<string, any> }) => {
  const [image, setImage] = useState<ImagePickerAsset>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const toast = useToastContext();

  async function pickImage() {
    const res = await getImageFromGallery();
    res && setImage(res);
  }

  async function submit() {
    try {
      setIsSubmitting(true);
      console.log({ stagesData });

      const data = formOneSchema
        .merge(formTwoSchema.pick({ school: true, student: true }))
        .parse(stagesData);
      const student: userT = {
        id: (mockUsers.length + 1).toString(),
        email: `newstudent@gmail.com`,
        ...data,
      };
      student.dateOfBirth = new Date(
        `${data.dob.month}/${data.dob.day}/${data.dob.year}`
      ).toString();
      console.log({ student });

      if (image) {
        student.profilePicture = image.uri;
      }
      await fakeRequest();
      mockUsers.push(student);
      setIsSubmitting(false);
      toast.show({ message: "Profile created successfully" });
      router.dismissAll();
      router.replace("/stacks/students");
    } catch (error) {
      console.log(error);
    }
    setIsSubmitting(false);
  }

  return (
    <>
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
          onPress={pickImage}
        >
          <ButtonText>Change Image</ButtonText>
        </Button>
      </Box>
      <ButtonWithSubmit
        size="lg"
        className=" rounded-lg "
        isSubmitting={isSubmitting}
        onPress={async () => {
          submit();
        }}
      >
        <ButtonText>{"Create account"}</ButtonText>
      </ButtonWithSubmit>
    </>
  );
};

export default AddStudentPage;
