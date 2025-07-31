import { View, ScrollView } from "react-native";
import React from "react";
import Container from "@/components/Container";
import { Heading } from "@/components/ui/heading";
import { Box } from "@/components/ui/box";
import { HStack } from "@/components/ui/hstack";
import { Text } from "@/components/ui/text";
import { Progress, ProgressFilledTrack } from "@/components/ui/progress";
import { Icon } from "@/components/ui/icon";
import {
  BookOpen,
  ChartNoAxesColumn,
  CheckCircle,
  Clock5,
  GraduationCap,
} from "lucide-react-native";
import { QuizT } from "@/types";
import { Button, ButtonText } from "@/components/ui/button";
import { SafeAreaView } from "react-native-safe-area-context";
import { Stack } from "expo-router";
import { Divider } from "@/components/ui/divider";

const ExamProgress = ({
  value,
  subject,
}: {
  value: number;
  subject: string;
}) => {
  return (
    <Box className="py-2 gap-1">
      <HStack space="md" className=" items-center justify-between">
        <Text size="md" numberOfLines={1} bold>
          {subject}
        </Text>

        <Text size="md" className=" text-end" bold>{`${value}%`}</Text>
      </HStack>
      <Progress value={value} size={"sm"}>
        <ProgressFilledTrack />
      </Progress>
    </Box>
  );
};

const QuizResult = ({
  subject,
  mark,
  title,
  passed,
}: {
  subject: string;
  mark: number;
  title: string;
  passed?: boolean;
}) => {
  return (
    <Box className=" py-2">
      <HStack className=" items-center justify-between">
        <Text bold>{subject}</Text>
        <Text className={passed ? " text-success-500" : "text-error-500"} bold>
          {mark}%
        </Text>
      </HStack>
      <HStack className=" items-center justify-between">
        <Text>{title}</Text>

        {passed ? (
          <HStack space="xs" className=" items-center">
            <Icon
              className=" text-typography-50 fill-success-500"
              as={CheckCircle}
            />
            <Text>Done</Text>
          </HStack>
        ) : (
          <Button size="sm" variant="link">
            <ButtonText>Retake</ButtonText>
          </Button>
        )}
      </HStack>
    </Box>
  );
};

const AcademicProgressPage = () => {
  return (
    <>
      <Container full paddingX>
        <ScrollView className=" pb-12" showsVerticalScrollIndicator={false}>
          <Heading size="md" className="text-typography-600 py-4">
            Latest Examination Results
          </Heading>
          {[
            { subject: "Mathematics", value: 80 },
            { subject: "English", value: 70 },
            { subject: "French", value: 20 },
          ].map((item) => (
            <ExamProgress
              key={item.subject}
              value={item.value}
              subject={item.subject}
            />
          ))}
          <Divider className="my-4" />
          <Heading size="md" className="text-typography-600">
            Latest Quiz Results
          </Heading>

          {[
            {
              id: "1",
              subject: "Mathematics",
              mark: 80,
              title: "Chapter 3 - Algebra",
              passed: true,
            },
            {
              id: "2",
              subject: "English",
              mark: 20,
              title: "Chapter 1 - Verbs",
              passed: false,
            },
          ].map((item) => (
            <QuizResult key={item.id} {...item} />
          ))}
          <Divider className="my-4" />
          <Heading size="md" className="text-typography-600">
            Practice Progress
          </Heading>
          <HStack className=" p-4 my-1 bg-primary-100 rounded-2xl">
            <Box className=" flex-1 gap-4">
              <Icon
                className=" text-primary-500 w-10 h-10"
                as={GraduationCap}
              />
              <Text size="md"> Overall Academic Accuracy</Text>
            </Box>
            <Heading className="text-primary-500">85%</Heading>
          </HStack>
          <HStack className=" p-4 my-1 bg-success-100 rounded-2xl">
            <Box className=" flex-1 gap-4">
              <Icon className=" text-success-500 w-10 h-10" as={Clock5} />
              <Text size="md"> Average Test Time</Text>
            </Box>
            <Heading className="text-success-500">120 mins</Heading>
          </HStack>
          <HStack className=" p-4 my-1 bg-info-100 rounded-2xl">
            <Box className=" flex-1 gap-4">
              <Icon className=" text-info-500 w-10 h-10" as={BookOpen} />
              <Text size="md"> Average Quiz Performance</Text>
            </Box>
            <Heading className="text-info-500">70%</Heading>
          </HStack>
          <Divider className="my-4" />
          <Heading size="md" className="text-typography-600">
            Improvement Areas
          </Heading>
          <HStack space="md" className="mb-4">
            <Icon className=" text-primary-500" as={ChartNoAxesColumn} />
            <Box className=" flex-1">
              <Heading>Physics: Forces and Motion</Heading>
              <Text>Review Newton's laws and their applications</Text>
            </Box>
          </HStack>
          <HStack space="md" className=" my-2">
            <Icon className=" text-primary-500" as={ChartNoAxesColumn} />
            <Box className=" flex-1">
              <Heading>Physics: Forces and Motion</Heading>
              <Text>Review Newton's laws and their applications</Text>
            </Box>
          </HStack>
          <HStack space="md" className=" my-2">
            <Icon className=" text-primary-500" as={ChartNoAxesColumn} />
            <Box className=" flex-1">
              <Heading>Physics: Forces and Motion</Heading>
              <Text>Review Newton's laws and their applications</Text>
            </Box>
          </HStack>
          <Box className="p-6"></Box>
        </ScrollView>
      </Container>
      <Stack.Screen options={{ title: "Academic Progress" }} />
    </>
  );
};

export default AcademicProgressPage;
