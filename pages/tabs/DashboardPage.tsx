import { ProgressFilledTrack } from "@/components/ui/progress";
import { VStack } from "@/components/ui/vstack";
import { Center } from "@/components/ui/center";

import { ScrollView, View } from "react-native";
import React from "react";
import Container from "@/components/Container";
import { Heading } from "@/components/ui/heading";
import { HStack } from "@/components/ui/hstack";
import { Text } from "@/components/ui/text";
import { Box } from "@/components/ui/box";
import { Progress } from "@/components/ui/progress";
import { currency, isParent } from "@/constants";
import { Icon } from "@/components/ui/icon";
import { Calendar, CheckSquare, Users, XSquare } from "lucide-react-native";
import { Button, ButtonText } from "@/components/ui/button";
import AcademicProgressBySubject, {
  AcademicProgressBySubjectPropsT,
} from "@/components/AcademicProgressBySubject";
import { paymentHistories } from "../stacks/wallet/WalletHistoryPage";
import WalletHistoryCard from "@/components/WalletHistoryCard";
import { Link } from "expo-router";
import LibraryCard from "@/components/LibraryCard";
import { libraries } from "../stacks/library/LibraryListPage";

const subjectProgress: AcademicProgressBySubjectPropsT[] = [
  {
    subject: "Mathematics",
    previousMark: 76,
    latestMark: 82,
  },
  {
    subject: "English",
    previousMark: 92,
    latestMark: 82,
  },
];

const DashboardPage = () => {
  const amountToPay = 100000;
  const amountPaid = 80000;
  const percentagePaid = Math.floor((amountPaid * 100) / amountToPay);
  return (
    <ScrollView>
      <Container paddingX paddingY className=" gap-x-40">
        <HStack className=" items-end justify-between">
          <Heading size="md" className=" uppercase text-typography-500">
            Payment Progress
          </Heading>
          <Text size="sm">Due: 18 Feb, 2025</Text>
        </HStack>
        <Box className=" gap-2 py-4">
          <Text size="sm">
            {`${currency}${amountPaid}`}/{`${currency}${amountToPay}`} paid
          </Text>

          <Progress
            value={percentagePaid}
            size={"sm"}
            className=" bg-secondary-500"
          >
            <ProgressFilledTrack className="bg-success-500" />
          </Progress>
          <HStack className=" items-center justify-between">
            <Text size="sm">
              You owe {`${currency} ${amountToPay - amountPaid}`}
            </Text>
            <Text size="sm">{`${100 - percentagePaid}% remaining`}</Text>
          </HStack>
        </Box>
        <Heading size="md" className=" uppercase text-typography-500 my-2">
          Tutor sessions
        </Heading>

        <Box className=" gap-4 py-2">
          <HStack
            space="md"
            className=" border-error-200 bg-error-50 rounded-2xl p-4"
          >
            <Icon className=" text-secondary-700" as={Calendar} />
            <Box className="flex-1">
              <Text>Upcoming tutorials</Text>
            </Box>
            <Text bold>3</Text>
          </HStack>
          <HStack
            space="md"
            className=" border-success-200 bg-success-50 rounded-2xl p-4"
          >
            <Icon className=" text-success-700" as={CheckSquare} />
            <Box className="flex-1">
              <Text>Completed tutorials</Text>
            </Box>
            <Text bold>3</Text>
          </HStack>
          <HStack
            space="md"
            className=" border-error-200 bg-error-50 rounded-2xl p-4"
          >
            <Icon className=" text-secondary-700" as={XSquare} />
            <Box className="flex-1">
              <Text>Missed tutorials</Text>
            </Box>
            <Text bold>3</Text>
          </HStack>
        </Box>
        <HStack className="items-center justify-between py-2">
          <Heading size="md" className=" uppercase text-typography-500">
            Latest Academic Progress
          </Heading>
          <Button size="sm" variant="link">
            <ButtonText>View All</ButtonText>
          </Button>
        </HStack>
        <Box className=" gap-4 py-2">
          {subjectProgress.map((item) => (
            <AcademicProgressBySubject key={item.subject} {...item} />
          ))}
        </Box>

        {isParent ? (
          <>
            <Heading size="md" className=" uppercase text-typography-500">
              Linked Children
            </Heading>
            <HStack className=" items-center justify-between py-6">
              <Box className=" gap-2">
                <Icon as={Users} />
                <Text italic>{2} children linked</Text>
              </Box>
              <Link href={"/stacks/students/add"} asChild>
                <Button size="sm" className="rounded-full">
                  <ButtonText>Add child</ButtonText>
                </Button>
              </Link>
            </HStack>
          </>
        ) : (
          <>
            <HStack className=" items-center justify-between">
              <Heading size="md" className=" uppercase text-typography-500">
                Library
              </Heading>
              <Link href={"/"} asChild>
                <Button variant="link" size="sm">
                  <ButtonText>View All</ButtonText>
                </Button>
              </Link>
            </HStack>
            <Box>
              <LibraryCard {...libraries[0]} />
            </Box>
          </>
        )}

        <HStack className=" items-center justify-between">
          <Heading size="md" className=" uppercase text-typography-500">
            Recent transactions
          </Heading>
          <Link href={"/stacks/wallet/history"} asChild>
            <Button variant="link" size="sm">
              <ButtonText>View All</ButtonText>
            </Button>
          </Link>
        </HStack>
        <Box className=" gap-2 py-4">
          {paymentHistories.map((item) => (
            <WalletHistoryCard key={item.id} {...item} />
          ))}
        </Box>
      </Container>
    </ScrollView>
  );
};
export default DashboardPage;
