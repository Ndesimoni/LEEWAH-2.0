import { Progress, ProgressFilledTrack } from "@/components/ui/progress";

import { useState } from "react";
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
import { FlatList, ScrollView, View } from "react-native";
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
import LinkedIn from "@/assets/images/linkedin.svg";
import Instagram from "@/assets/images/instagram.svg";
import Facebook from "@/assets/images/Facebook.svg";
import Whatsapp from "@/assets/images/whatsapp.svg";
import Gmail from "@/assets/images/gmail.svg";
import { Grid, GridItem } from "@/components/ui/grid";
import { Tabs } from "expo-router";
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
import { router } from "expo-router";
const HomePage = () => {
  const [showFaceVerifyModal, setShowFaceVerifyModal] = useState(false);
  const [showDocumentVerifyModal, setShowDocumentVerifyModal] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);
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
      function: () => {},
      callToActionText: "Get started",
      icon: GraduationCap,
    },
    {
      name: "tutor",
      description: "Find Qualified Tutors Instantly",
      function: () => {},
      callToActionText: "Explore tutors",
      icon: UserPen,
    },
    {
      name: "quiz",
      description: "Ace Your Exams With Past Questions",
      function: () => {},
      callToActionText: "View resources",
      icon: Files,
    },
  ]);

  function toggleFaceVerifyModal() {
    setShowFaceVerifyModal(!showFaceVerifyModal);
  }
  function toggleDocumentVerifyModal() {
    setShowDocumentVerifyModal(!showDocumentVerifyModal);
  }
  function toggleHelpModal() {
    setShowHelpModal(!showHelpModal);
  }
  return (
    <>
      <Container full paddingX>
        <SafeAreaView className=" gap-6">
          <HStack space="sm" className=" justify-between items-center">
            <HStack space="md" className=" items-center">
              <Avatar size={"lg"}>
                <AvatarFallbackText>""</AvatarFallbackText>
                <AvatarImage
                  source={{
                    uri: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80",
                  }}
                />
              </Avatar>
              <Box className=" gap-2 ">
                <Text size="xs">Welcome</Text>
                <Text bold>Thanau Abbas</Text>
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
              <Pressable>
                <Bell />
              </Pressable>
            </HStack>
          </HStack>
          <ScrollView className=" gap-6" showsVerticalScrollIndicator={false}>
            <HStack className=" flex-wrap items-stretch">
              <Box className="pr-1 py-2 w-1/2 ">
                <VStack space="3xl" className=" p-4 bg-[#E1F2F5] rounded-lg">
                  <Home1 />
                  <Text numberOfLines={2} bold>
                    Pay School Fee
                  </Text>
                </VStack>
              </Box>
              <Box className="pl-1 py-2 w-1/2">
                <VStack space="3xl" className=" p-4 bg-[#E8F5E5] rounded-lg">
                  <Home2 />
                  <Text bold>Access Past Exam Questions</Text>
                </VStack>
              </Box>
              <Box className="pr-1 py-2 w-1/2">
                <VStack space="3xl" className=" p-4 bg-[#F2EBB8] rounded-lg">
                  <Home3 />
                  <Text bold>Enroll in Evening Program</Text>
                </VStack>
              </Box>
              <Box className="pl-1 py-2 w-1/2">
                <VStack space="3xl" className=" p-4 bg-[#F5E4EF] rounded-lg">
                  <Home4 />
                  <Text bold>Explore Tutors</Text>
                </VStack>
              </Box>
            </HStack>
            <Box className=" gap-4">
              <Heading size="sm" className=" text-typography-400 uppercase">
                Verification
              </Heading>
              <VStack space="md">
                <HStack
                  space="md"
                  className=" justify-between items-center p-2 border rounded-md border-typography-100"
                >
                  <Box className="gap-1">
                    <Text size="sm" bold>
                      Selfie
                    </Text>
                    <Text size="sm">Verify your facial id</Text>
                  </Box>
                  <Button
                    size="sm"
                    className=" bg-primary-100 rounded-full"
                    onPress={toggleFaceVerifyModal}
                  >
                    <ButtonText className=" text-typography-950">
                      Start now
                    </ButtonText>
                    <ButtonIcon
                      className=" text-typography-950 bg-primary-200 rounded-full p-2"
                      as={ChevronRight}
                    />
                  </Button>
                </HStack>
                <HStack
                  space="md"
                  className=" justify-between items-center p-2 border rounded-md border-typography-100"
                >
                  <Box className="gap-1 ">
                    <Text size="sm" bold>
                      Documents
                    </Text>
                    <Text size="sm">Verify your documents </Text>
                  </Box>
                  <Button
                    size="sm"
                    className=" bg-primary-100 rounded-full"
                    onPress={toggleDocumentVerifyModal}
                  >
                    <ButtonText className=" text-typography-950">
                      Start now
                    </ButtonText>
                    <ButtonIcon
                      className=" text-typography-950 bg-primary-200 rounded-full p-2"
                      as={ChevronRight}
                    />
                  </Button>
                </HStack>
              </VStack>
            </Box>
            {Boolean(listOfActionsToComplete.length) && (
              <Box className=" gap-4">
                <HStack space="sm" className=" items-center justify-between">
                  <Heading size="sm" className=" text-typography-400 uppercase">
                    Complete your profile setup
                  </Heading>
                  <Button action="secondary" variant="link">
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

            <VideoScreen
              videoSource=""
              progress={lastLearnigProgress}
              setProgress={setLastLearnigProgress}
            />

            <Box className=" gap-4">
              <HStack space="sm" className=" items-center justify-between">
                <Heading size="sm" className=" text-typography-400 uppercase">
                  Continue learning
                </Heading>
              </HStack>
              <Box className="gap-4 p-4 rounded-lg bg-typography-50 border border-typography-100 ">
                <HStack space="md" className=" items-center">
                  <Icon className=" text-primary-500" as={BookOpen} />
                  <Text size="sm">{"Mathematics Past question"}</Text>
                </HStack>
                <HStack space="md" className=" items-center">
                  <Box className="w-1/2">
                    <Text size="md" numberOfLines={1} bold>
                      {"Chapter 1 Algebra level 7"}
                    </Text>
                  </Box>
                  <Box className="w-1/2">
                    <Text
                      size="sm"
                      className=" text-end"
                    >{`Progress ${lastLearnigProgress}%`}</Text>
                  </Box>
                </HStack>
                <Progress value={lastLearnigProgress} size={"md"}>
                  <ProgressFilledTrack />
                </Progress>
                <Button size="sm" className=" bg-primary-100 rounded-full">
                  <ButtonText className=" text-typography-950">
                    Continue reading
                  </ButtonText>
                  <ButtonIcon
                    className=" text-typography-950 bg-primary-200 rounded-full p-2"
                    as={ChevronRight}
                  />
                </Button>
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
                  onPress={toggleDocumentVerifyModal}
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
                  onPress={toggleDocumentVerifyModal}
                >
                  <ButtonText>Donate Now</ButtonText>
                </Button>
              </HStack>
            </Box>
          </ScrollView>
        </SafeAreaView>
      </Container>
      {true && (
        //@ts-ignore
        <Modal isOpen={showFaceVerifyModal} onClose={toggleFaceVerifyModal}>
          <ModalBackdrop onPress={toggleFaceVerifyModal}>
            <Pressable
              className="flex-1 w-full"
              onPress={toggleFaceVerifyModal}
            ></Pressable>
          </ModalBackdrop>
          <ModalContent
            className={
              " flex-1 bg-transparent border-transparent justify-end w-screen"
            }
          >
            <VStack
              space="xl"
              className=" bg-white rounded-2xl  px-4 py-12 items-center"
            >
              <Icon
                size="xl"
                className=" w-10 h-10 rotate-180 text-secondary-700"
                as={Info}
              />
              <Heading>Get Verified</Heading>
              <Text className=" text-center ">
                To ensure your account is secure, please verify your identity.
              </Text>
              <Box className=" gap-2 py-4">
                <Button
                  className=" rounded-xl"
                  onPress={() => {
                    router.push("/stacks/face-verification");
                    toggleFaceVerifyModal();
                  }}
                >
                  <ButtonText>Start Verification</ButtonText>
                </Button>
                <Button
                  className=" rounded-xl"
                  variant="link"
                  onPress={toggleFaceVerifyModal}
                >
                  <ButtonText>Remind me later</ButtonText>
                </Button>
              </Box>
            </VStack>
          </ModalContent>
        </Modal>
      )}

      {true && (
        //@ts-ignore
        <Drawer
          isOpen={showDocumentVerifyModal}
          onClose={toggleDocumentVerifyModal}
          size="sm"
          anchor="bottom"
        >
          <Pressable
            className="flex-1 py-10 w-screen"
            onPress={toggleDocumentVerifyModal}
          >
            <DrawerBackdrop />
          </Pressable>
          <DrawerContent className={" rounded-t-3xl h-[40vh] "}>
            <DrawerHeader className="rounded-t-2xl">
              <Box>
                <Heading>Select Document Type</Heading>
                <Text>
                  Upload proof of your identity by submitting a document below
                </Text>
              </Box>
            </DrawerHeader>
            <DrawerBody className=" gap-8">
              <Button
                size="lg"
                variant="link"
                className=" justify-start"
                onPress={() => {
                  router.push("/stacks/document-verification");
                  toggleDocumentVerifyModal();
                }}
              >
                <ButtonIcon as={UserSquare} />
                <ButtonText className=" text-typography-800">
                  National ID
                </ButtonText>
              </Button>
              <Button size="lg" variant="link" className=" justify-start">
                <ButtonIcon as={Globe} />
                <ButtonText className=" text-typography-800">
                  Passport
                </ButtonText>
              </Button>
              <Button size="lg" variant="link" className=" justify-start">
                <ButtonIcon as={FileText} />
                <ButtonText className=" text-typography-800">
                  Driver's License
                </ButtonText>
              </Button>
            </DrawerBody>
          </DrawerContent>
        </Drawer>
      )}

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
          <DrawerContent className={" rounded-t-2xl h-[40vh]"}>
            <DrawerHeader className="rounded-t-2xl">
              <Box>
                <Heading>How can we help?</Heading>
              </Box>
            </DrawerHeader>
            <DrawerBody className=" gap-8">
              <Pressable className=" p-4 border border-typography-100 rounded-lg flex flex-row  justify-between items-center">
                <HStack space="md" className=" items-center">
                  <Message />
                  <Text>Chat with an agent</Text>
                </HStack>
                <Icon as={ChevronRight} />
              </Pressable>
              <Pressable className=" p-4 border border-typography-100 rounded-lg flex flex-row  justify-between items-center">
                <HStack space="md" className=" items-center">
                  <MessageQuestion />
                  <Text>FAQ</Text>
                </HStack>
                <Icon as={ChevronRight} />
              </Pressable>
              <Box className=" gap-2">
                <Text>Contact us on our social media outlets</Text>
                <HStack space="xl" className=" items-center ">
                  <Pressable>
                    <LinkedIn />
                  </Pressable>
                  <Pressable>
                    <Instagram />
                  </Pressable>
                  <Pressable>
                    <Facebook />
                  </Pressable>
                  <Pressable>
                    <Whatsapp />
                  </Pressable>
                  <Pressable>
                    <Gmail />
                  </Pressable>
                </HStack>
              </Box>
            </DrawerBody>
          </DrawerContent>
        </Drawer>
      )}
    </>
  );
};
export default HomePage;
