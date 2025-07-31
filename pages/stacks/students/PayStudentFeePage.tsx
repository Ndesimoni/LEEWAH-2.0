import { View, Text } from "react-native";
import React from "react";
import Container from "@/components/Container";
import Input from "@/components/Input";
import { useForm } from "react-hook-form";
import { Button, ButtonText } from "@/components/ui/button";
import { router, Stack } from "expo-router";

const PayStudentFeePage = () => {
  const { control } = useForm({
    defaultValues: {
      school: "High Grade School",
      grade: "grade 10",
      studentId: "12345678",
      term: "first",
    },
  });
  return (
    <Container paddingX paddingY full>
      <Input
        control={control}
        name="school"
        type={{
          inputType: "dropDown",
          options: [
            { displayText: "High Grade School", value: "High Grade School" },
            {
              displayText: "Metodies Girls School",
              value: "Metodies Girls School",
            },
          ],
        }}
        label="School"
      />
      <Input
        control={control}
        name="grade"
        type={{
          inputType: "dropDown",
          options: [
            { displayText: "Grade 10", value: "grade 10" },
            { displayText: "Grade 11", value: "grade 11" },
          ],
        }}
        label="Grade"
      />
      <Input
        control={control}
        name="studentId"
        type={{
          inputType: "text",
        }}
        label="Student ID"
      />
      <Input
        control={control}
        name="term"
        type={{
          inputType: "dropDown",
          options: [
            { displayText: "First term fee", value: "first" },
            { displayText: "Second term fee", value: "second" },
            { displayText: "Third term fee", value: "third" },
          ],
        }}
        label="Term"
      />

      <Button
        size="lg"
        className=" rounded-2xl my-4"
        onPress={() => {
          router.push({
            pathname: "/stacks/payments/pay",
            params: { subcriptionId: "01" },
          });
        }}
      >
        <ButtonText>Continue to payment</ButtonText>
      </Button>
      <Stack.Screen options={{ title: "Pay fees" }} />
    </Container>
  );
};

export default PayStudentFeePage;
