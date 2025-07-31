import { FlatList, SectionList, View } from "react-native";
import React, { useState } from "react";
import Container from "@/components/Container";
import GroupToggleButtons from "@/components/GroupToggleButtons";
import { academicSystems, currency } from "@/constants";
import { academicSystemsT, PastQuestionT, QuizT } from "@/types";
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
import { BookOpen, Eye, ShoppingBag } from "lucide-react-native";
import { Text } from "@/components/ui/text";
import { router, Stack } from "expo-router";

export const quizzes: QuizT[] = [
  {
    id: "123",
    subject: "Mathematics",
    time: 60,
    level: "grade 1",
    passMark: 80,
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
      {
        question: "what is the square root of 16?",
        answer: "4",
        options: ["23", "4", "2", "3"],
      },
      {
        question: "what is the square root of 16?",
        answer: "4",
        options: ["23", "4", "2", "3"],
      },
      {
        question: "what is the square root of 16?",
        answer: "4",
        options: ["23", "4", "2", "3"],
      },
      {
        question: "what is the square root of 16?",
        answer: "4",
        options: ["23", "4", "2", "3"],
      },
      {
        question: "what is the square root of 16?",
        answer: "4",
        options: ["23", "4", "2", "3"],
      },
      {
        question: "what is the square root of 16?",
        answer: "4",
        options: ["23", "4", "2", "3"],
      },
      {
        question: "what is the square root of 16?",
        answer: "4",
        options: ["23", "4", "2", "3"],
      },
      {
        question: "what is the square root of 16?",
        answer: "4",
        options: ["23", "4", "2", "3"],
      },
    ],
  },
  {
    id: "1245",
    subject: "Mathematics",
    time: 60,
    level: "grade 2",
    passMark: 80,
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
  },
  {
    id: "12233",
    subject: "English",
    time: 60,
    level: "grade 3",
    passMark: 80,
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
  },
  {
    id: "12a4323",
    subject: "English",
    time: 60,
    level: "grade 1",
    passMark: 80,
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
  },
];

const groupedQuizzes = quizzes.reduce((accumulated, item) => {
  const key = item.subject;
  if (!accumulated[key]) {
    accumulated[key] = [];
  }
  accumulated[key].push(item);
  return accumulated;
}, {} as Record<string, QuizT[]>);

const subjects = Object.keys(groupedQuizzes);

const QuizSelectionPage = () => {
  const { control, watch } = useForm<{
    subject: string;
    level: string;
  }>();

  const subject = watch("subject");
  const level = watch("level");
  const questions =
    !subject || !level
      ? []
      : groupedQuizzes[subject].filter((item) => item.level === level);

  return (
    <>
      <Container className=" gap-4" full paddingX>
        <Text>Test your knowledge with quizzes or timed challenges.</Text>
        <Box className=" gap-4 py-2">
          <Box>
            <Input
              control={control}
              name="subject"
              label="Select Subject"
              type={{
                inputType: "dropDown",
                placeholder: "Choose a subject",
                options: subjects.map((item) => ({
                  displayText: item,
                  value: item,
                })),
              }}
            />
          </Box>
          <Box>
            <Input
              control={control}
              name="level"
              label="Select grade"
              type={{
                inputType: "dropDown",
                placeholder: "Select a grade",
                options: [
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
        </Box>
        <Box className=" py-10">
          <Button
            size="lg"
            isDisabled={!level || !subject}
            onPress={() => {
              router.push({
                pathname: "/stacks/quizzes/interactive-quiz",
                params: {
                  quizId:
                    questions[Math.floor(Math.random() * questions.length)].id,
                },
              });
            }}
          >
            <ButtonIcon as={BookOpen} />
            <ButtonText>Start Quiz</ButtonText>
          </Button>
        </Box>
      </Container>
      <Stack.Screen options={{ title: "Interactive Practice" }} />
    </>
  );
};

export default QuizSelectionPage;
