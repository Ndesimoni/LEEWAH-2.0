import { KeyboardAvoidingView, ScrollView, View } from "react-native";
import React, { useState } from "react";
import Container from "@/components/Container";
import { Center } from "@/components/ui/center";
import { Box } from "@/components/ui/box";
import AvatarWithGradient from "@/components/AvatarWithGradient";
import { demoProfileImage, isParent } from "@/constants";
import { Button, ButtonIcon, ButtonText } from "@/components/ui/button";
import { Camera } from "lucide-react-native";
import { HStack } from "@/components/ui/hstack";
import { Text } from "@/components/ui/text";
import { useForm } from "react-hook-form";
import Input from "@/components/Input";
import { router, Stack, useLocalSearchParams } from "expo-router";
import {
  fakeRequest,
  getImageFromGallery,
  handleSubmitErrorHandler,
} from "@/utils";
import { ImagePickerAsset } from "expo-image-picker";
import { ButtonWithSubmit } from "@/components/hoc/ButtonWithSubmit";
import { useToastContext } from "@/components/context/ToastContextProvider";
import { useAppContext } from "@/context/AppContextProvider";
import { zodResolver } from "@hookform/resolvers/zod";
import { userSchema } from "@/schemas";
import { userT } from "@/types";
import { mockUsers } from "@/constants/mockedData";

const isPaymentDue = true;

const EditProfile = () => {
  const { studentId } = useLocalSearchParams<{ studentId: string }>();
  const [newImage, setNewImage] = useState<ImagePickerAsset | null>(null);
  const { user, accountType, setUser } = useAppContext();
  const defaultUser = studentId
    ? mockUsers.find((item) => item.id === studentId)
    : user;
  const {
    control,
    formState: { isDirty, isSubmitting },
    handleSubmit,
    getValues,
  } = useForm({
    defaultValues: defaultUser,
    resolver: zodResolver(userSchema.partial()),
  });
  const toast = useToastContext();

  const isParent = accountType === "parent";

  async function submit(data: Partial<userT>) {
    await fakeRequest();
    if (newImage) {
      data.profilePicture = newImage.uri;
    }
    let index = mockUsers.findIndex((item) => item.id === defaultUser?.id);
    index = index < 0 ? 0 : index;
    mockUsers[index] = { ...mockUsers[index], ...data };
    if (isParent && !studentId) {
      setUser(userSchema.parse(mockUsers[index]));
    } else {
      setUser(userSchema.parse(mockUsers[index]));
    }
    toast.show({ message: "Account successfully edited" });
    router.back();
  }

  if (!user) {
    return null;
  }

  return (
    <>
      <Container paddingX paddingY full>
        <Center>
          <Box className=" w-1/2 aspect-square relative">
            <AvatarWithGradient
              url={newImage?.uri ?? defaultUser?.profilePicture}
            />
            <Button
              variant="link"
              className=" absolute right-4 bottom-4 p-4 aspect-square bg-background-100 rounded-full border"
              onPress={() => {
                getImageFromGallery().then((res) => {
                  setNewImage(res);
                });
              }}
            >
              <ButtonIcon as={Camera} />
            </Button>
          </Box>
        </Center>
        <Center className="p-4">
          <Box className="py-1 px-2 rounded-full bg-background-300">
            <Text className=" capitalize" bold>
              {!studentId ? "Parent" : defaultUser?.student?.grade}
            </Text>
          </Box>
        </Center>
        {!isDirty && !studentId && (
          <HStack
            className={` p-4 rounded-2xl ${
              isPaymentDue ? "bg-error-100" : "bg-success-100"
            }  items-center justify-between`}
          >
            <Text className=" text-typography-900" bold>
              Tuition Fee
            </Text>
            {isPaymentDue ? (
              <Text className=" text-error-500" bold>
                Due
              </Text>
            ) : (
              <Text className=" text-success-500" bold>
                Paid
              </Text>
            )}
          </HStack>
        )}
        <KeyboardAvoidingView behavior="padding" keyboardVerticalOffset={80}>
          <ScrollView className=" py-4" showsVerticalScrollIndicator={false}>
            <Box className=" gap-2">
              <Input
                control={control}
                name="name"
                type={{ inputType: "text" }}
                label="Name"
              />
              <Input
                control={control}
                name="email"
                type={{ inputType: "text" }}
                label="Email Address"
              />
              {studentId && (
                <Input
                  control={control}
                  name="school.name"
                  type={{ inputType: "text" }}
                  label="School"
                />
              )}
            </Box>
          </ScrollView>
        </KeyboardAvoidingView>

        {isParent && studentId && (
          <Box>
            <Text>Payment Status</Text>
            <HStack className=" items-center justify-between">
              <Text className={`${isPaymentDue && "text-error-500"}`} bold>
                {isPaymentDue ? "Payment due" : "Payment up to date"}
              </Text>
              {isPaymentDue ? (
                <Button
                  size="sm"
                  className="bg-primary-100 rounded-full"
                  onPress={() => {
                    router.push("/stacks/students/pay-fee");
                  }}
                >
                  <ButtonText className=" text-primary-500">Pay now</ButtonText>
                </Button>
              ) : (
                <Text className=" text-success-500" bold>
                  Active
                </Text>
              )}
            </HStack>
          </Box>
        )}

        <ButtonWithSubmit
          className="round-2xl my-4"
          size="lg"
          isSubmitting={isSubmitting}
          onPress={handleSubmit(submit, handleSubmitErrorHandler)}
        >
          <ButtonText> {isDirty ? "Save Edits" : "Edit"}</ButtonText>
        </ButtonWithSubmit>
      </Container>
      <Stack.Screen
        options={{ title: studentId ? "Edit Student Profile" : "Edit Profile" }}
      />
    </>
  );
};

export default EditProfile;
