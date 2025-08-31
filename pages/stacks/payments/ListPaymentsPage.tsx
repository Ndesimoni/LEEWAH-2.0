import { View, Text, FlatList } from "react-native";
import React, { useState } from "react";
import Container from "@/components/Container";
import { Button, ButtonGroup, ButtonText } from "@/components/ui/button";
import { HStack } from "@/components/ui/hstack";
import { Icon } from "@/components/ui/icon";
import {
  Check,
  CheckCircle,
  Clock,
  Clock5,
  File,
  FileText,
} from "lucide-react-native";
import { Box } from "@/components/ui/box";
import { Heading } from "@/components/ui/heading";
import GroupToggleButtons from "@/components/GroupToggleButtons";
import { paymentStatesT, paymentT } from "@/types";
import { paymentStates } from "@/constants";
import PaymentStatementCard, {
  PaymentStatementCardT,
} from "@/components/PaymentStamentCard";
import { Stack } from "expo-router";
import { mockPayments, mockSchools, mockUsers } from "@/constants/mockedData";
import { getStudentFeeTotal } from "@/utils";

const ListPaymentsPage = () => {
  const [selectedPaymentState, setSelectedPaymentState] =
    useState<paymentStatesT>("due");
  function toggleSelectedState(state: paymentStatesT) {
    setSelectedPaymentState(state);
  }
  const [user, ...childrenList] = mockUsers;
  const payments: (paymentT & { paymentState: paymentStatesT })[] =
    childrenList.flatMap((item) => {
      const studentId = item.student?.id;
      const school = mockSchools.find((school) => school.id === item.school)!;
      const grade = school.grades.find(
        (grade) => grade.name === item.student?.grade
      )!;
      return grade.semisters.flatMap((semister) => {
        const payment = mockPayments.find(
          (item) =>
            item.school === school.id &&
            item.grade === grade.name &&
            item.semister === semister.name &&
            item.studentId === studentId
        );
        console.log({ studentId });
        console.log({ mockPayments });

        const { total } = getStudentFeeTotal({
          school: school.id,
          grade: grade.name,
          semister: semister.name,
        });
        const paymentState: paymentStatesT =
          payment && payment.amountPaid === total
            ? "completed"
            : new Date() > new Date(semister.latestPaymentDate)
            ? "due"
            : "upcoming";
        return {
          studentId: item.student?.id!,
          school: school.id,
          grade: grade.name,
          semister: semister.name,
          amountPaid: payment ? payment.amountPaid : total!,
          date: payment ? payment.date : semister.latestPaymentDate,
          paymentState,
        } satisfies paymentT & { paymentState: paymentStatesT };
      });
    });
  return (
    <>
      <Container full paddingX>
        <GroupToggleButtons
          options={paymentStates}
          selected={selectedPaymentState}
          updateFunc={toggleSelectedState}
        />
        <FlatList
          className="mt-6"
          data={payments.filter(
            (item) => item.paymentState === selectedPaymentState
          )}
          renderItem={({ item }) => (
            <PaymentStatementCard paymentKeys={item} isListing />
          )}
        />
      </Container>
      <Stack.Screen options={{ title: "School fees Payments" }}></Stack.Screen>
    </>
  );
};

export default ListPaymentsPage;
