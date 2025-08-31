import { ProgressFilledTrack } from "@/components/ui/progress";
import { VStack } from "@/components/ui/vstack";
import { Center } from "@/components/ui/center";

import { ScrollView, View } from "react-native";
import React, { useState } from "react";
import Container from "@/components/Container";
import { Heading } from "@/components/ui/heading";
import { HStack } from "@/components/ui/hstack";
import { Text } from "@/components/ui/text";
import { Box } from "@/components/ui/box";
import { Progress } from "@/components/ui/progress";
import { currency, isParent } from "@/constants";
import { Icon } from "@/components/ui/icon";
import { Calendar, CheckSquare, Users, X, XSquare } from "lucide-react-native";
import { Button, ButtonIcon, ButtonText } from "@/components/ui/button";
import AcademicProgressBySubject, {
  AcademicProgressBySubjectPropsT,
} from "@/components/AcademicProgressBySubject";
import { paymentHistories } from "../stacks/wallet/WalletHistoryPage";
import WalletHistoryCard from "@/components/WalletHistoryCard";
import { Link } from "expo-router";
import LibraryCard from "@/components/LibraryCard";
import { libraries } from "../stacks/library/LibraryListPage";
import { Divider } from "@/components/ui/divider";
import { mockPayments, mockUsers } from "@/constants/mockedData";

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
  const [showOutStandingBalance, setShowOutStandingBalance] = useState(true);
  const amountToPay = 100000;
  const amountPaid = 80000;
  const percentagePaid = Math.floor((amountPaid * 100) / amountToPay);

  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <Container paddingX className=" gap-x-40">
        {showOutStandingBalance && (
          <Box>
            <Box className=" gap-4 p-4 rounded-2xl bg-primary-50 border-primary-500 border">
              <HStack className=" justify-between items-center">
                <Heading>Outstanding Balance</Heading>
                <Button
                  variant="link"
                  onPress={() => {
                    setShowOutStandingBalance(false);
                  }}
                >
                  <ButtonIcon className=" text-typography-500" as={X} />
                </Button>
              </HStack>
              <Text>
                Sandra Emmanuel’s $50 balance was due on 18th Feb., 2025. Please
                pay up
              </Text>
              <Button className=" rounded-full">
                <ButtonText>Pay Now</ButtonText>
              </Button>
            </Box>
            <Divider className="mt-4 mb-2" />
          </Box>
        )}
        <HStack className=" items-center justify-between">
          <Heading size="md" className=" uppercase text-typography-500">
            Payment Progress
          </Heading>
          <Text size="sm">
            Due: <Text underline>18 Feb, 2025</Text>
          </Text>
        </HStack>
        <Box className=" gap-2 py-4">
          <Text size="sm">
            {`${currency}${amountPaid.toLocaleString()} / ${amountToPay.toLocaleString()}`}{" "}
            paid
          </Text>

          <Progress
            value={percentagePaid}
            size={"sm"}
            className=" bg-secondary-500"
          >
            <ProgressFilledTrack className="bg-success-500 relative">
              <Box className=" absolute w-2 aspect-square rounded-full bg-success-500 border-typography-50 -right-1 border"></Box>
            </ProgressFilledTrack>
          </Progress>
          <HStack className=" items-center justify-between">
            <Text size="sm">
              You owe{" "}
              {`${currency} ${(amountToPay - amountPaid).toLocaleString()}`}
            </Text>
            <Text size="sm">{`${100 - percentagePaid}% remaining`}</Text>
          </HStack>
        </Box>
        <Divider className="mt-4 mb-2" />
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
        <Divider className="mt-4 mb-2" />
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
            <Divider className="mt-4 mb-2" />
            <Heading size="md" className=" uppercase text-typography-500">
              Linked Children
            </Heading>
            <HStack className=" items-center justify-between py-6">
              <Box className=" gap-2">
                <Icon as={Users} />
                <Text italic>{mockUsers.length - 1} children linked</Text>
              </Box>
              <Link href={"/stacks/students/add/0"} asChild>
                <Button size="sm" className="rounded-full">
                  <ButtonText>Add child</ButtonText>
                </Button>
              </Link>
            </HStack>
          </>
        ) : (
          <>
            <Divider className="mt-4 mb-2" />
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
        <Divider className="mt-4 mb-2" />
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
          {mockPayments.map((item, index) => (
            <Box key={index}>
              <WalletHistoryCard {...item} />
              <Divider className="my-1" />
            </Box>
          ))}
        </Box>
      </Container>
    </ScrollView>
  );
};
export default DashboardPage;
