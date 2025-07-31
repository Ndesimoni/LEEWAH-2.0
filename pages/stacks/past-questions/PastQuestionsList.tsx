import { FlatList, SectionList, View } from "react-native";
import React, { useState } from "react";
import Container from "@/components/Container";
import GroupToggleButtons from "@/components/GroupToggleButtons";
import { academicSystems, currency } from "@/constants";
import { academicSystemsT, PastQuestionT } from "@/types";
import { useForm } from "react-hook-form";
import { HStack } from "@/components/ui/hstack";
import { Box } from "@/components/ui/box";
import Input from "@/components/Input";
import { Heading } from "@/components/ui/heading";
import {
  Button,
  ButtonGroup,
  ButtonIcon,
  ButtonText,
} from "@/components/ui/button";
import { Eye, ShoppingBag } from "lucide-react-native";
import { Text } from "@/components/ui/text";
import { router, Stack } from "expo-router";

export const pastQuestions: PastQuestionT[] = [
  {
    id: "123",
    subject: "Mathematics",
    year: 2021,
    time: 60,
    level: "grade 1",
    price: 100,
    passMark: 80,
    answerReview: true,
    paper: 1,
    questions: [
      {
        question: "what is 3*4+7/8?",
        answer: "7",
        options: ["10", "7", "22", "35"],
      },
      {
        question: "what is the square root of 16?",
        answer: "4",
        options: ["23", "4", "2", "3"],
      },
    ],
    instruction: `Welcome to this set of mathematics multiple-choice questions. Each question has four answer options, but only one is correct. Read each question carefully and select the best answer. Good luck!`,
  },
  {
    id: "1245",
    subject: "Mathematics",
    year: 2022,
    time: 60,
    level: "grade 2",
    price: 100,
    passMark: 80,
    answerReview: true,
    paper: 1,
    questions: [
      {
        question: "what is 3*4+7/8?",
        answer: "7",
        options: ["10", "7", "22", "35"],
      },
      {
        question: "what is the square root of 16?",
        answer: "4",
        options: ["23", "4", "2", "3"],
      },
    ],
    instruction: `Welcome to this set of mathematics multiple-choice questions. Each
            question has four answer options, but only one is correct. Read each
            question carefully and select the best answer. Good luck!`,
  },
  {
    id: "12233",
    subject: "English",
    year: 2023,
    time: 60,
    level: "grade 3",
    price: 100,
    passMark: 80,
    answerReview: true,
    paper: 1,
    questions: [
      {
        question: "what is the plural of knife?",
        answer: "Knives",
        options: ["Knifes", "Knifies", "Knives", "Knivies"],
      },
      {
        question: "what is the past tense of do",
        answer: "did",
        options: ["done", "doned", "don", "did"],
      },
    ],
    instruction: `Welcome to this set of english multiple-choice questions. Each
            question has four answer options, but only one is correct. Read each
            question carefully and select the best answer. Good luck!`,
  },
  {
    id: "12a4323",
    subject: "English",
    year: 2023,
    time: 60,
    level: "grade 1",
    price: 100,
    passMark: 80,
    answerReview: true,
    paper: 1,
    questions: [
      {
        question: "what is the plural of knife?",
        answer: "Knives",
        options: ["Knifes", "Knifies", "Knives", "Knivies"],
      },
      {
        question: "what is the past tense of do",
        answer: "did",
        options: ["done", "doned", "don", "did"],
      },
    ],
    instruction: `Welcome to this set of english multiple-choice questions. Each
            question has four answer options, but only one is correct. Read each
            question carefully and select the best answer. Good luck!`,
  },
];

const groupedPastedQuestions = pastQuestions.reduce((accumulated, item) => {
  const key = item.subject;
  if (!accumulated[key]) {
    accumulated[key] = [];
  }
  accumulated[key].push(item);
  return accumulated;
}, {} as Record<string, PastQuestionT[]>);

const subjects = Object.keys(groupedPastedQuestions);
const sections = subjects.map((item) => ({
  title: item,
  data: groupedPastedQuestions[item] ?? [],
}));

const PastQuestionsList = () => {
  const [selectedAcademicSystem, setSelectedAcademicSystem] =
    useState<academicSystemsT>("english");
  const { control, setValue, watch } = useForm<{
    subject: string;
    level: string;
  }>({
    defaultValues: {
      subject: "all",
      level: "all",
    },
  });

  const subject = watch("subject");
  const level = watch("level");
  return (
    <>
      <Container className=" gap-4" full paddingX>
        <GroupToggleButtons
          options={academicSystems}
          selected={selectedAcademicSystem}
          updateFunc={(value) => {
            setSelectedAcademicSystem(value);
          }}
        />

        <HStack space="md">
          <Box className="flex-1">
            <Input
              control={control}
              name="subject"
              type={{
                inputType: "dropDown",
                options: [
                  {
                    displayText: "All subjects",
                    value: "all",
                  },
                  ...subjects.map((item) => ({
                    displayText: item,
                    value: item,
                  })),
                ],
              }}
            />
          </Box>
          <Box className="flex-1">
            <Input
              control={control}
              name="level"
              type={{
                inputType: "dropDown",
                options: [
                  {
                    displayText: "All Levels",
                    value: "all",
                  },
                  {
                    displayText: "Grade 1",
                    value: "grade 1",
                  },
                  {
                    displayText: "Grade 2",
                    value: "grade 2",
                  },
                  {
                    displayText: "Grade 3",
                    value: "grade 3",
                  },
                ],
              }}
            />
          </Box>
        </HStack>

        <SectionList
          sections={sections
            .filter(
              (item) =>
                subject === "all" ||
                item.title.toLowerCase() === subject.toLowerCase()
            )
            .map((item) => ({
              ...item,
              data: item.data.filter(
                (item) =>
                  level === "all" ||
                  item.level.toLowerCase() === level.toLowerCase()
              ),
            }))}
          renderSectionHeader={({ section: { title } }) => (
            <HStack
              className=" justify-between items-center bg-background-100"
              space="md"
            >
              <Heading size="md" className=" capitalize">
                {title}
              </Heading>
              <Button variant="link" onPress={() => setValue("subject", title)}>
                <ButtonText>View All</ButtonText>
              </Button>
            </HStack>
          )}
          renderItem={({ item }) => (
            <Box className=" gap-2 p-2 border border-typography-200 rounded-md mb-2">
              <HStack space="md" className=" justify-between items-center">
                <Text size="lg" bold>
                  {`${item.year} ${item.subject} ${
                    item.paper && `paper ${item.paper}`
                  }`}
                </Text>
                <Text bold>{`${currency} ${item.price}`}</Text>
              </HStack>
              <Text numberOfLines={2} className=" text-typography-600">
                {item.questions[0].question}
              </Text>
              <ButtonGroup space="sm" flexDirection="row">
                <Button
                  variant="outline"
                  className="flex-1 rounded-xl"
                  onPress={() => {
                    router.push({
                      pathname: "/stacks/past-questions/paper",
                      params: {
                        pastQuestionId: item.id,
                      },
                    });
                  }}
                >
                  <ButtonIcon as={Eye} />
                  <ButtonText>Preview</ButtonText>
                </Button>
                <Button
                  variant="outline"
                  className="flex-1 bg-primary-100 rounded-xl border-0"
                >
                  <ButtonIcon as={ShoppingBag} />
                  <ButtonText>Purchase</ButtonText>
                </Button>
              </ButtonGroup>
            </Box>
          )}
        />
        <Box className="gap-2"></Box>
      </Container>
      <Stack.Screen options={{ title: "Past Exam Questions" }} />
    </>
  );
};

export default PastQuestionsList;
