import { View, Text, ScrollView } from "react-native";
import React from "react";
import Container from "@/components/Container";
import Input from "@/components/Input";
import { useForm } from "react-hook-form";
import { Button, ButtonText } from "@/components/ui/button";
import { router, Stack, useLocalSearchParams } from "expo-router";
import { mockSchools, mockUsers } from "@/constants/mockedData";
import { startCase } from "lodash";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { handleSubmitErrorHandler } from "@/utils";
import { studentFeePaymentSchema } from "@/schemas";
import { studentFeePaymentT } from "@/types";

const PayStudentFeePage = () => {
  const { studentId } = useLocalSearchParams<{ studentId: string }>();

  const student =
    mockUsers.find((item) => item.id === studentId) ?? mockUsers[1];

  const { control, watch, handleSubmit } = useForm({
    defaultValues: {
      grade: student?.student?.grade,
      studentId: student?.student?.id,
      school: student?.school,
    },
    resolver: zodResolver(studentFeePaymentSchema),
  });

  const school = watch("school");
  const grades = mockSchools.find((item) => item.id === school)?.grades ?? [];
  const grade = watch("grade");
  const semesters = grades.find((item) => item.name === grade)?.semisters ?? [];

  function submit(data: studentFeePaymentT) {
    router.push({
      pathname: "/stacks/payments/select-options",
      params: { subcriptionId: "01", ...data },
    });
  }

  return (
    <Container paddingX paddingY full>
      <ScrollView>
        <Input
          control={control}
          name="school"
          type={{
            inputType: "dropDown",
            options: mockSchools.map((item) => ({
              value: item.id,
              displayText: startCase(item.name),
            })),
          }}
          label="School"
        />
        <Input
          control={control}
          name="grade"
          type={{
            inputType: "dropDown",
            options: grades.map((item) => ({
              value: item.name,
              displayText: startCase(item.name),
            })),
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
          name="semister"
          type={{
            inputType: "dropDown",
            options: semesters.map((item) => ({
              value: item.name,
              displayText: startCase(item.name),
            })),
          }}
          label="Semister"
        />

        <Button
          size="lg"
          className=" rounded-2xl my-10 "
          onPress={handleSubmit(submit, handleSubmitErrorHandler)}
        >
          <ButtonText>Continue to payment</ButtonText>
        </Button>
      </ScrollView>
      <Stack.Screen options={{ title: "Pay fees" }} />
    </Container>
  );
};

export default PayStudentFeePage;
