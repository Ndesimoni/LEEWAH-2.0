import { Progress, ProgressFilledTrack } from "@/components/ui/progress";

import { useEffect, useState } from "react";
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
import { CloseIcon } from "@/components/ui/icon";
import {
  Avatar,
  AvatarGroup,
  AvatarBadge,
  AvatarFallbackText,
  AvatarImage,
} from "@/components/ui/avatar";
import {
  BookOpen,
  ChevronRight,
  Files,
  FileText,
  Globe,
  GraduationCap,
  Heart,
  IconNode,
  Info,
  LucideIcon,
  User,
  UserPen,
  UserSquare,
  X,
} from "lucide-react-native";
import { VStack } from "@/components/ui/vstack";
import { Icon } from "@/components/ui/icon";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { FlatList, ScrollView, TouchableOpacity, View } from "react-native";
import React from "react";
import Container from "@/components/Container";
import { HStack } from "@/components/ui/hstack";
import { Box } from "@/components/ui/box";
import { Pressable } from "@/components/ui/pressable";
import Bell from "@/assets/images/Bell.svg";
import MessageQuestion from "@/assets/images/message-question.svg";
import Home1 from "@/assets/images/Home1.svg";
import Home2 from "@/assets/images/Home2.svg";
import Home3 from "@/assets/images/Home3.svg";
import Home4 from "@/assets/images/Home4.svg";
import Message from "@/assets/images/message.svg";

import { SafeAreaView } from "react-native-safe-area-context";
import { Button, ButtonIcon, ButtonText } from "@/components/ui/button";
import {
  Drawer,
  DrawerBackdrop,
  DrawerBody,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
} from "@/components/ui/drawer";
import VideoScreen from "@/components/VideoPlayer";
import { Link, Redirect, router } from "expo-router";
import VerificationCards from "@/components/VerificationCards";
import VerificationOptionsPopOvers from "@/components/VerificationOptionsPopOvers";
import LibraryCard from "@/components/LibraryCard";
import { libraries } from "../stacks/library/LibraryListPage";
import SocialMediaLinks from "@/components/SocialMediaLinks";
import { Divider } from "@/components/ui/divider";
import { useAppContext } from "@/context/AppContextProvider";
import { useDocumentVerificationContext } from "@/components/context/DocumentVerificationProvider";

const HomePage = () => {
  const { user, commonAsyncStoreValues } = useAppContext();
  const { toggleFaceVerifyModal, toggleDocumentVerifyModal } =
    useDocumentVerificationContext();

  const [showHelpModal, setShowHelpModal] = useState(false);

  const [showListOfItemsToComplete, setShowListOfItemsToComplete] =
    useState(true);
  const [lastLearnigProgress, setLastLearnigProgress] = useState(15);
  const [listOfActionsToComplete, setListOfActionsToComplete] = useState<
    {
      name: string;
      icon: LucideIcon;
      description: string;
      callToActionText: string;
      function: (action: string) => void;
    }[]
  >([
    {
      name: "fee",
      description: "Pay School Fees With Ease",
      function: () => {
        router.push("/stacks/students/pay-fee");
      },
      callToActionText: "Get started",
      icon: GraduationCap,
    },
    {
      name: "tutor",
      description: "Find Qualified Tutors Instantly",
      function: () => {
        router.push("/stacks/tutors");
      },
      callToActionText: "Explore tutors",
      icon: UserPen,
    },
    {
      name: "quiz",
      description: "Ace Your Exams With Past Questions",
      function: () => {
        router.push("/stacks/past-questions");
      },
      callToActionText: "View resources",
      icon: Files,
    },
  ]);

  const minutesPastSinceOnboarded =
    !commonAsyncStoreValues?.onboardedAt ||
    typeof commonAsyncStoreValues.onboardedAt !== "string"
      ? 0
      : (new Date().getTime() -
          new Date(commonAsyncStoreValues?.onboardedAt).getTime()) /
        (60 * 1000);

  const pastOnBoardingWindow = minutesPastSinceOnboarded > 2;

  console.log({ pastOnBoardingWindow });
  console.log({ minutesPastSinceOnboarded });

  const showIntroVideo = !pastOnBoardingWindow;

  const showVerificationCard =
    ((!user?.verifications ||
      (user.verifications && user.verifications.length < 2)) &&
      !pastOnBoardingWindow) ||
    !pastOnBoardingWindow;

  useEffect(() => {
    if (!showVerificationCard) {
      return;
    }
    showVerificationCard &&
    user?.verifications?.some((item) => item.type === "Selfie")
      ? toggleDocumentVerifyModal()
      : toggleFaceVerifyModal();
  }, []);

  function toggleHelpModal() {
    setShowHelpModal(!showHelpModal);
  }
  if (!user) {
    return <Redirect href={".."} />;
  }
  return (
    <>
      <Container full paddingX>
        <SafeAreaView className=" gap-4 space-y-4">
          <HStack space="sm" className=" justify-between items-center pt-2">
            <HStack space="md" className=" items-center">
              <Link asChild href={"/stacks/account/edit-profile"}>
                <TouchableOpacity>
                  <Avatar size={"lg"}>
                    <AvatarFallbackText>{user.name}</AvatarFallbackText>
                    <AvatarImage
                      source={{
                        uri: user.profilePicture,
                      }}
                    />
                  </Avatar>
                </TouchableOpacity>
              </Link>
              <Box className=" gap-2 ">
                <Text size="xs">Welcome</Text>
                <Text className=" capitalize" bold>
                  {user.name}
                </Text>
              </Box>
            </HStack>
            <HStack space="xl" className=" items-center">
              <Pressable
                onPress={() => {
                  setShowHelpModal(true);
                }}
              >
                <MessageQuestion />
              </Pressable>
              <Pressable
                onPress={() => {
                  router.push("/stacks/notifications");
                }}
              >
                <Bell />
              </Pressable>
            </HStack>
          </HStack>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerClassName="gap-4 pb-20"
          >
            <HStack className=" flex-wrap items-stretch">
              <Pressable
                className="py-2 w-1/2 "
                onPress={() => {
                  router.push("/stacks/students/pay-fee");
                }}
                style={{ paddingRight: 8 }}
              >
                <VStack space="3xl" className=" p-4 bg-[#E1F2F5] rounded-2xl ">
                  <Home1 />
                  <Text numberOfLines={2} bold>
                    Pay School Fee
                  </Text>
                </VStack>
              </Pressable>
              <Pressable
                className="py-2 w-1/2"
                onPress={() => {
                  router.push("/stacks/past-questions");
                }}
                style={{ paddingLeft: 8 }}
              >
                <VStack space="3xl" className=" p-4 bg-[#E8F5E5] rounded-2xl ">
                  <Home2 />
                  <Text bold>Access Past Exam Questions</Text>
                </VStack>
              </Pressable>
              <Pressable
                className="py-2 w-1/2 relative"
                onPress={() => {
                  router.push("/stacks/evening-schools");
                }}
                style={{ paddingRight: 8 }}
              >
                <VStack
                  space="3xl"
                  className=" p-4 bg-[#F2EBB8] rounded-2xl absolute "
                  style={{ bottom: 8 }}
                >
                  <Home3 />
                  <Text bold>Enroll in Evening Program</Text>
                </VStack>
              </Pressable>
              <Pressable
                className=" py-2 w-1/2"
                onPress={() => {
                  router.push("/stacks/tutors");
                }}
                style={{ paddingLeft: 8 }}
              >
                <VStack space="3xl" className=" p-4 bg-[#F5E4EF] rounded-2xl ">
                  <Home4 />
                  <Text bold>Explore Tutors</Text>
                </VStack>
              </Pressable>
            </HStack>
            {showVerificationCard && (
              <>
                <Divider className="my-1" />
                <VerificationCards />
              </>
            )}
            {Boolean(listOfActionsToComplete.length) &&
              showListOfItemsToComplete && (
                <Box className=" gap-4">
                  <Divider className="" />
                  <HStack space="sm" className=" items-center justify-between">
                    <Heading
                      size="sm"
                      className=" text-typography-400 uppercase"
                    >
                      Complete your profile setup
                    </Heading>
                    <Button
                      action="secondary"
                      variant="link"
                      onPress={() => {
                        setShowListOfItemsToComplete(false);
                      }}
                    >
                      <ButtonIcon as={X} />
                    </Button>
                  </HStack>

                  <FlatList
                    className=" gap-2"
                    data={listOfActionsToComplete}
                    horizontal
                    ItemSeparatorComponent={() => <Box className=" p-1" />}
                    showsHorizontalScrollIndicator={false}
                    renderItem={({ item }) => (
                      <Box className="gap-2 p-4 rounded-lg bg-typography-50 border border-typography-100 w-[40vw]">
                        <Icon className=" text-primary-500" as={item.icon} />
                        <Text size="sm">{item.description}</Text>
                        <Button
                          size="sm"
                          onPress={() => {
                            item.function(item.name);
                          }}
                          className=" justify-start"
                          variant="link"
                        >
                          <ButtonText>{item.callToActionText}</ButtonText>
                          <ButtonIcon
                            className="  bg-primary-200 rounded-full p-2"
                            as={ChevronRight}
                          />
                        </Button>
                      </Box>
                    )}
                  />
                </Box>
              )}
            {showIntroVideo && (
              <VideoScreen
                videoSource=""
                progress={lastLearnigProgress}
                setProgress={setLastLearnigProgress}
              />
            )}

            <Box className=" gap-4">
              <HStack space="sm" className=" items-center justify-between">
                <Heading size="sm" className=" text-typography-400 uppercase">
                  Continue learning
                </Heading>
              </HStack>
              <Box>
                <LibraryCard {...libraries[0]} />
              </Box>
            </Box>
            <Box className=" gap-4">
              <Heading size="sm" className=" text-typography-400 uppercase">
                Start learning
              </Heading>
              <HStack
                space="md"
                className=" justify-between items-center p-2 border rounded-md border-typography-100"
              >
                <Box className="gap-1 w-1/2">
                  <Text size="sm" bold>
                    Take a leap
                  </Text>
                  <Text size="sm">
                    Explore courses and start your learning journey.
                  </Text>
                </Box>
                <Button
                  size="sm"
                  className=" bg-primary-100 rounded-full"
                  onPress={() => {
                    router.push("/stacks/library");
                  }}
                >
                  <ButtonText className=" text-typography-950">
                    Explore
                  </ButtonText>
                  <ButtonIcon
                    className=" text-typography-950 bg-primary-200 rounded-full p-2"
                    as={ChevronRight}
                  />
                </Button>
              </HStack>
            </Box>
            <Box>
              <HStack
                space="md"
                className=" justify-between items-center p-2 border rounded-md border-typography-100"
              >
                <Box className="gap-1 w-1/2">
                  <HStack space="sm" className=" items-center">
                    <Icon
                      className=" text-error-500 fill-error-500"
                      as={Heart}
                    />
                    <Text size="md" bold>
                      Support Education
                    </Text>
                  </HStack>
                  <Text size="sm">
                    Make education accessible. Every donation counts!
                  </Text>
                </Box>
                <Button
                  size="sm"
                  className=" rounded-full"
                  onPress={() => {
                    router.push("/stacks/donations");
                  }}
                >
                  <ButtonText>Donate Now</ButtonText>
                </Button>
              </HStack>
            </Box>
          </ScrollView>
        </SafeAreaView>
      </Container>
      <VerificationOptionsPopOvers />
      {true && (
        //@ts-ignore
        <Drawer
          isOpen={showHelpModal}
          size="sm"
          onClose={toggleHelpModal}
          anchor="bottom"
        >
          <Pressable
            className="flex-1 py-10 w-screen"
            onPress={toggleHelpModal}
          >
            <DrawerBackdrop />
          </Pressable>
          <DrawerContent className={" rounded-t-2xl h-[45vh]"}>
            <DrawerHeader className="rounded-t-2xl">
              <Box>
                <Heading>How can we help?</Heading>
              </Box>
            </DrawerHeader>
            <DrawerBody className=" ">
              <Box className=" gap-4 py-2">
                <Link
                  href={"/stacks/support/chat"}
                  onPress={toggleHelpModal}
                  asChild
                >
                  <Pressable className=" p-4 border border-typography-100 rounded-lg flex flex-row  justify-between items-center">
                    <HStack space="md" className=" items-center">
                      <Message />
                      <Text>Chat with an agent</Text>
                    </HStack>
                    <Icon as={ChevronRight} />
                  </Pressable>
                </Link>
                <Link
                  href={"/stacks/support/faqs"}
                  onPress={toggleHelpModal}
                  asChild
                >
                  <Pressable className=" p-4 border border-typography-100 rounded-lg flex flex-row  justify-between items-center">
                    <HStack space="md" className=" items-center">
                      <MessageQuestion />
                      <Text>FAQ</Text>
                    </HStack>
                    <Icon as={ChevronRight} />
                  </Pressable>
                </Link>
              </Box>
              <SocialMediaLinks />
            </DrawerBody>
          </DrawerContent>
        </Drawer>
      )}
    </>
  );
};
export default HomePage;
