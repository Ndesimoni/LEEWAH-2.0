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
import { Button, ButtonText } from "@/components/ui/button";
import { HStack } from "@/components/ui/hstack";
import {
  Checkbox,
  CheckboxGroup,
  CheckboxIcon,
  CheckboxIndicator,
  CheckboxLabel,
} from "@/components/ui/checkbox";
import {
  BookOpen,
  Check,
  Clock5,
  FileText,
  LockKeyhole,
  Watch,
  X,
} from "lucide-react-native";
import { Box } from "@/components/ui/box";
import { Redirect, router, Stack, useLocalSearchParams } from "expo-router";
import { pastQuestions } from "./PastQuestionsList";
import { BlurView } from "expo-blur";
import { SafeAreaView } from "react-native-safe-area-context";

const paid = false;

const PaperPage = () => {
  const [showModal, setShowModal] = useState(false);
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);
  const { pastQuestionId } = useLocalSearchParams<{
    pastQuestionId: string;
  }>();
  const [startTest, setStartTest] = useState(false);
  const [endTest, setEndTest] = useState(false);
  const [responses, setResponses] = useState<[number, string][]>([]);
  const [timeLeft, setTimeLeft] = useState(0);
  const [viewResults, setViewResults] = useState(false);
  const paper = pastQuestions.find((item) => item.id === pastQuestionId);
  const correctlyAnswer = responses.reduce((accumulated, item) => {
    if (paper?.questions[item[0]].answer === item[1]) {
      accumulated++;
    }
    return accumulated;
  }, 0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (startTest && paper) {
      setTimeLeft(paper.time);
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev === 1) {
            setEndTest(true);
            clearInterval(interval);
          }
          return prev - 1;
        });
      }, 1000 * 60);
    }
    return () => {
      interval && clearInterval(interval);
    };
  }, [startTest]);
  if (!paper) {
    return <Redirect href={".."} />;
  }
  const percentage = Math.floor(
    (correctlyAnswer / paper.questions.length) * 100
  );
  return (
    <>
      <Container full>
        {!startTest ? (
          <Container paddingX>
            <Text>{paper.instruction}</Text>
            <Text className=" py-1" bold>
              Questions: {paper.questions.length}
            </Text>
            <Text className=" py-1" bold>
              Time: {paper.time} Mins
            </Text>
            <Text className=" py-1" bold>
              Pass mark: {paper.passMark}%
            </Text>
            <Text className=" py-1" bold>
              Answer review: {paper.answerReview ? "Yes" : "No"}
            </Text>
            <Box className="py-6">
              <Button size="lg" onPress={() => setStartTest(true)}>
                <ButtonText>Start Test</ButtonText>
              </Button>
            </Box>
          </Container>
        ) : !viewResults ? (
          <>
            {!paid ? (
              <>
                <View className=" flex-1 relative">
                  <Box className="p-4 gap-2 bg-primary-500">
                    <Text className=" text-typography-50">
                      Get full access to all past exam questions, timed practice
                      tests, and expert solutions with a premium subscription.
                    </Text>
                    <HStack space="md" className=" items-center ">
                      <Icon className=" text-typography-50" as={BookOpen} />
                      <Text className=" text-typography-50">
                        Full access to all subjects
                      </Text>
                    </HStack>
                    <HStack space="md" className=" items-center ">
                      <Icon className=" text-typography-50" as={Clock5} />
                      <Text className=" text-typography-50">
                        Timed quizzes & interactive practice
                      </Text>
                    </HStack>
                    <HStack space="md" className=" items-center ">
                      <Icon className=" text-typography-50" as={Watch} />
                      <Text className=" text-typography-50">
                        Track progress & performance
                      </Text>
                    </HStack>

                    <Button
                      size="lg"
                      className=" bg-typography-100 rounded-lg my-2"
                      onPress={() => setShowSubscriptionModal(true)}
                    >
                      <ButtonText className=" text-primary-500">
                        Subscribe Now
                      </ButtonText>
                    </Button>
                  </Box>
                  <Container paddingX>
                    {paper.questions.map((item, index) => (
                      <Box key={index} className=" gap-4 py-2">
                        <HStack space="md" className=" items-start">
                          <Text>{index + 1}</Text>
                          <Text>{item.question}</Text>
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
                                      String(value[0]) === index.toString()
                                  );
                                  if (existingValueIndex < 0) {
                                    return [...prev, [index, e[e.length - 1]]];
                                  }
                                  prev[existingValueIndex][1] = e[e.length - 1];
                                  return [...prev];
                                });
                            }
                          }}
                        >
                          {item.options.map((option) => {
                            return (
                              <HStack
                                key={option}
                                space="xl"
                                className="  items-center"
                              >
                                <Checkbox
                                  value={option}
                                  className=" gap-4"
                                  isChecked={option === item.answer}
                                >
                                  <CheckboxIndicator
                                    className={` rounded-full`}
                                  >
                                    <CheckboxIcon
                                      className={`rounded-full`}
                                      as={item.answer === option ? Check : X}
                                    />
                                  </CheckboxIndicator>
                                  <CheckboxLabel>{option}</CheckboxLabel>
                                </Checkbox>

                                {item.answer === option && (
                                  <Text className="text-success-500" bold>
                                    Answer
                                  </Text>
                                )}
                              </HStack>
                            );
                          })}
                        </CheckboxGroup>
                      </Box>
                    ))}
                  </Container>
                  <BlurView
                    intensity={8}
                    style={{
                      position: "absolute",
                      width: "100%",
                      height: "50%",
                      bottom: 0,
                      padding: 10,
                      backgroundColor: "transparent",
                    }}
                  >
                    <SafeAreaView className="flex-1 relative ">
                      <Button
                        className=" bottom-10 absolute w-full"
                        size="lg"
                        onPress={() => setShowSubscriptionModal(true)}
                      >
                        <ButtonText>Subcribe Now To Unlock</ButtonText>
                      </Button>
                    </SafeAreaView>
                  </BlurView>
                </View>
              </>
            ) : (
              <Container paddingX full>
                <HStack className=" pb-4 items-center justify-between">
                  <Text size="sm">
                    Answered {responses.length} of {paper.questions.length}{" "}
                    questions
                  </Text>
                  <Text bold>Time Left: {timeLeft} mins</Text>
                </HStack>
                <FlatList
                  data={paper.questions}
                  renderItem={({ item, index }) => (
                    <Box className=" gap-4 py-2">
                      <HStack space="md" className=" items-start">
                        <Text>{index + 1}</Text>
                        <Text>{item.question}</Text>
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
                                    String(value[0]) === index.toString()
                                );
                                if (existingValueIndex < 0) {
                                  return [...prev, [index, e[e.length - 1]]];
                                }
                                prev[existingValueIndex][1] = e[e.length - 1];
                                return [...prev];
                              });
                          }
                        }}
                      >
                        {item.options.map((option) => {
                          const selected = responses.find(
                            (item) => item[0] === index
                          );
                          const isChecked =
                            (selected && selected[1] === option) ||
                            item.answer === option;
                          if (endTest) {
                            return (
                              <HStack
                                key={option}
                                space="xl"
                                className="  items-center"
                              >
                                <Checkbox
                                  value={option}
                                  className=" gap-4"
                                  isChecked={isChecked ?? undefined}
                                >
                                  <CheckboxIndicator
                                    className={` rounded-full ${
                                      isChecked &&
                                      item.answer !== option &&
                                      "bg-error-500 border-error-500"
                                    }`}
                                  >
                                    <CheckboxIcon
                                      className={`rounded-full ${
                                        isChecked &&
                                        item.answer !== option &&
                                        "bg-error-500 border-error-500"
                                      }`}
                                      as={item.answer === option ? Check : X}
                                    />
                                  </CheckboxIndicator>
                                  <CheckboxLabel>{option}</CheckboxLabel>
                                </Checkbox>
                                {isChecked && item.answer !== option && (
                                  <Text className="text-error-500" bold>
                                    Wrong answer selected
                                  </Text>
                                )}
                                {!selected && item.answer === option && (
                                  <Text className="text-secondary-500" bold>
                                    Right answer but not selected
                                  </Text>
                                )}
                              </HStack>
                            );
                          }
                          return (
                            <Checkbox
                              key={option}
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
                  )}
                />
                <Box className="py-2">
                  <Button
                    onPress={() => {
                      !endTest ? setShowModal(true) : setViewResults(true);
                    }}
                  >
                    <ButtonText>
                      {endTest ? "View Results" : "Submit"}
                    </ButtonText>
                  </Button>
                </Box>
              </Container>
            )}
          </>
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
                      setStartTest(false);
                      setEndTest(false);
                      setViewResults(false);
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
                    !endTest && setEndTest(true);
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
      {
        //@ts-ignore
        <Modal
          isOpen={showSubscriptionModal}
          className=" max-h-[100vh]"
          onClose={() => {
            setShowSubscriptionModal(false);
          }}
        >
          <ModalBackdrop />
          <ModalContent className={" top-1/4"}>
            <ModalBody className=" gap-4">
              <Center className=" gap-2">
                <Box className=" p-4 border-2 aspect-square rounded-full border-primary-500">
                  <Icon
                    className=" w-10 h-10 text-primary-500"
                    as={LockKeyhole}
                  />
                </Box>
                <Heading size="sm">Get full access to all questions </Heading>
                <Text className=" text-center">
                  Unlock our complete library of questions and answers
                </Text>
              </Center>
              <Box className=" pt-4 gap-4">
                <Button
                  size="lg"
                  onPress={() => {
                    router.push("/stacks/past-questions/subcriptions");
                    setShowSubscriptionModal(false);
                  }}
                >
                  <ButtonText>Upgrade Now</ButtonText>
                </Button>
                <Button
                  size="lg"
                  variant="link"
                  onPress={() => {
                    console.log("swicth to quiz");
                  }}
                >
                  <ButtonText>Take a Quiz</ButtonText>
                </Button>
              </Box>
            </ModalBody>
          </ModalContent>
        </Modal>
      }
      <Stack.Screen
        options={{ title: `${paper.level} ${paper.subject} ${paper.year}` }}
      />
    </>
  );
};
export default PaperPage;
