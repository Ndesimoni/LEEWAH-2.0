import {
  Modal,
  ModalBackdrop,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from "@/components/ui/modal";
import { Center } from "@/components/ui/center";
import { Heading } from "@/components/ui/heading";
import { Icon, CloseIcon } from "@/components/ui/icon";

import { FlatList, ScrollView, View } from "react-native";
import React, { useEffect, useState } from "react";
import Container from "@/components/Container";
import { Text } from "@/components/ui/text";
import { Button, ButtonGroup, ButtonText } from "@/components/ui/button";
import { HStack } from "@/components/ui/hstack";
import {
  Checkbox,
  CheckboxGroup,
  CheckboxIcon,
  CheckboxIndicator,
  CheckboxLabel,
} from "@/components/ui/checkbox";
import { Check, FileText } from "lucide-react-native";
import { Box } from "@/components/ui/box";
import { Redirect, router, Stack, useLocalSearchParams } from "expo-router";

import { BlurView } from "expo-blur";
import { SafeAreaView } from "react-native-safe-area-context";
import { quizzes } from "./QuizSelectionPage";

const InteractivePaperPage = () => {
  const [showModal, setShowModal] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const { quizId } = useLocalSearchParams<{
    quizId: string;
  }>();
  const [responses, setResponses] = useState<[number, string][]>([]);
  const [timeLeft, setTimeLeft] = useState(0);
  const [viewResults, setViewResults] = useState(false);
  const paper = quizzes.find((item) => item.id === quizId);
  const correctlyAnswer = responses.reduce((accumulated, item) => {
    if (paper?.questions[item[0]].answer === item[1]) {
      accumulated++;
    }
    return accumulated;
  }, 0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (paper) {
      setTimeLeft(paper.time);
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev === 1) {
            clearInterval(interval);
          }
          return prev - 1;
        });
      }, 1000 * 60);
    }
    return () => {
      interval && clearInterval(interval);
    };
  }, []);
  if (!paper) {
    return <Redirect href={".."} />;
  }
  const percentage = Math.floor(
    (correctlyAnswer / paper.questions.length) * 100
  );
  const question = paper.questions[currentIndex];

  return (
    <>
      <Container full>
        {!viewResults ? (
          <Container paddingX full>
            <HStack space="xs" className=" py-2">
              {paper.questions.map((_, index) => (
                <Box
                  className={` flex-1 p-1 ${
                    currentIndex >= index
                      ? "bg-primary-500"
                      : "bg-background-50"
                  } rounded-full`}
                ></Box>
              ))}
            </HStack>
            <HStack className=" pb-4 items-center justify-between">
              <Text size="sm">
                Question {currentIndex + 1} of {paper.questions.length}{" "}
                questions
              </Text>
              <Text bold>Time Left: {timeLeft} mins</Text>
            </HStack>
            <Box className=" gap-4 py-2">
              <HStack space="md" className=" items-start">
                <Text>{currentIndex + 1}</Text>
                <Text>{question.question}</Text>
              </HStack>
              <CheckboxGroup
                className="gap-4"
                value={responses.map((item) => item[1])}
                onChange={(e: string[]) => {
                  if (Array.isArray(e)) {
                    e.length &&
                      setResponses((prev) => {
                        const existingValueIndex = prev.findIndex(
                          (value) =>
                            String(value[0]) === currentIndex.toString()
                        );
                        if (existingValueIndex < 0) {
                          return [...prev, [currentIndex, e[e.length - 1]]];
                        }
                        prev[existingValueIndex][1] = e[e.length - 1];
                        return [...prev];
                      });
                  }
                }}
              >
                {question.options.map((option) => {
                  return (
                    <Checkbox
                      key={`${currentIndex}-${option}`}
                      value={option}
                      className=" gap-4"
                    >
                      <CheckboxIndicator className="rounded-full">
                        <CheckboxIcon as={Check} />
                      </CheckboxIndicator>
                      <CheckboxLabel>{option}</CheckboxLabel>
                    </Checkbox>
                  );
                })}
              </CheckboxGroup>
            </Box>

            <ButtonGroup space="md" flexDirection="row" className=" py-6">
              <Button
                className={`flex-1 rounded-xl `}
                variant="outline"
                isDisabled={currentIndex === 0}
                style={{
                  opacity: currentIndex === 0 ? 0 : 1,
                }}
                size="lg"
                onPress={() => {
                  setCurrentIndex((prev) => prev - 1);
                }}
              >
                <ButtonText>Previous</ButtonText>
              </Button>
              <Button
                className={`flex-1 rounded-xl`}
                size="lg"
                onPress={() => {
                  currentIndex === paper.questions.length - 1
                    ? setShowModal(true)
                    : setCurrentIndex((prev) => prev + 1);
                }}
                isDisabled={!responses.some((item) => item[0] === currentIndex)}
              >
                <ButtonText>
                  {currentIndex === paper.questions.length - 1
                    ? "Submit"
                    : "Next"}
                </ButtonText>
              </Button>
            </ButtonGroup>
          </Container>
        ) : (
          <Container paddingX>
            <Box className="py-10">
              <Center className=" gap-4 ">
                <Icon
                  className={` w-20 h-20  ${
                    percentage >= paper.passMark
                      ? "fill-primary-100 text-primary-500"
                      : "fill-error-100 text-error-500"
                  }`}
                  as={FileText}
                />
                <Heading size="4xl">{percentage}%</Heading>
                <Text bold>
                  {percentage >= paper.passMark
                    ? " Congratulations. You passed"
                    : "Your score is low"}
                </Text>
                <Text>{`You answered ${correctlyAnswer} of ${paper.questions.length} correctly`}</Text>
                <Box className=" gap-4 w-full py-4">
                  <Button
                    size="lg"
                    className=" rounded-2xl"
                    onPress={() => {
                      router.back();
                    }}
                  >
                    <ButtonText>Proceed</ButtonText>
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className=" rounded-2xl"
                    onPress={() => {
                      setResponses([]);
                      setViewResults(false);
                      setCurrentIndex(0);
                    }}
                  >
                    <ButtonText>Try again</ButtonText>
                  </Button>
                </Box>
              </Center>
            </Box>
          </Container>
        )}
      </Container>

      <Stack.Screen options={{ title: "Interactive Practice" }} />

      {
        //@ts-ignore
        <Modal
          isOpen={showModal}
          className=" max-h-[100vh]"
          onClose={() => {
            setShowModal(false);
          }}
        >
          <ModalBackdrop />
          <ModalContent className={" top-1/4"}>
            <ModalHeader>
              <Heading className=" text-center" size="lg">
                Submit test
              </Heading>
              <ModalCloseButton>
                <Icon as={CloseIcon} />
              </ModalCloseButton>
            </ModalHeader>
            <ModalBody className=" gap-4">
              <Text>
                You still have {timeLeft} minute left to review your answers.
                You wont be able to edit answers after you click submit. Do you
                still want to submit?
              </Text>
              <Box className=" pt-4 gap-4">
                <Button
                  size="lg"
                  onPress={() => {
                    setShowModal(false);
                    setViewResults(true);
                  }}
                >
                  <ButtonText>Yes Submit</ButtonText>
                </Button>
                <Button
                  size="lg"
                  variant="link"
                  onPress={() => {
                    setShowModal(false);
                  }}
                >
                  <ButtonText>I want to review</ButtonText>
                </Button>
              </Box>
            </ModalBody>
          </ModalContent>
        </Modal>
      }
    </>
  );
};
export default InteractivePaperPage;
