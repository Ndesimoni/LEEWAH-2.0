import { ScrollView, View } from "react-native";
import React from "react";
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
import { router } from "expo-router";

const isPaymentDue = true;

const EditProfile = () => {
  const defaultValues = {
    name: "Sandra Emmanuel",
    email: "sandraemmanuel@gmail.com",
    school: "ABC High School",
  };
  const {
    control,
    formState: { isDirty },
  } = useForm({
    defaultValues,
  });

  return (
    <Container paddingX paddingY full>
      <Center>
        <Box className=" w-1/2 aspect-square relative">
          <AvatarWithGradient url={demoProfileImage} />
          <Button
            variant="link"
            className=" absolute right-4 bottom-4 p-4 aspect-square bg-background-100 rounded-full"
          >
            <ButtonIcon as={Camera} />
          </Button>
        </Box>
      </Center>
      <Center className="p-4">
        <Box className="py-1 px-2 rounded-full bg-background-300">
          <Text bold>{isParent ? "Parent" : "Grade 10"}</Text>
        </Box>
      </Center>
      {!isDirty && (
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
      <ScrollView className=" py-4">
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
          {!isParent && (
            <Input
              control={control}
              name="school"
              type={{ inputType: "text" }}
              label="School"
            />
          )}
        </Box>
      </ScrollView>

      {isDirty && !isParent && (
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

      <Button className="round-2xl my-4" size="lg">
        <ButtonText> {isDirty ? "Save Edits" : "Edit"}</ButtonText>
      </Button>
    </Container>
  );
};

export default EditProfile;
