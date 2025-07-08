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
  ChevronRight,
  FileText,
  Globe,
  Info,
  User,
  UserSquare,
} from "lucide-react-native";
import { VStack } from "@/components/ui/vstack";
import { Icon } from "@/components/ui/icon";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { ScrollView, View } from "react-native";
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
const HomePage = () => {
  const [showFaceVerifyModal, setShowFaceVerifyModal] = useState(false);
  const [showDocumentVerifyModal, setShowDocumentVerifyModal] = useState(false);

  function toggleFaceVerifyModal() {
    setShowFaceVerifyModal(!showFaceVerifyModal);
  }
  function toggleDocumentVerifyModal() {
    setShowDocumentVerifyModal(!showFaceVerifyModal);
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
              <Pressable>
                <MessageQuestion />
              </Pressable>
              <Pressable>
                <Bell />
              </Pressable>
            </HStack>
          </HStack>
          <ScrollView className=" gap-6" showsVerticalScrollIndicator={false}>
            <HStack className=" flex-wrap items-stretch">
              <Box className="pr-1 py-2 w-1/2">
                <VStack space="3xl" className=" p-4 bg-[#E1F2F5] rounded-lg">
                  <Home1 />
                  <Text bold>Pay School Fee</Text>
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
                  <Box className="gap-1">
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
            <Box className=" gap-4">
              <Heading size="sm" className=" text-typography-400 uppercase">
                Start learning
              </Heading>
            </Box>
          </ScrollView>
        </SafeAreaView>
      </Container>
      {true && (
        //@ts-ignore
        <Modal isOpen={showFaceVerifyModal} onClose={toggleFaceVerifyModal}>
          <ModalBackdrop onPress={toggleFaceVerifyModal} />
          <ModalContent
            className={
              " flex-1 bg-transparent border-transparent justify-end py-28"
            }
          >
            <VStack
              space="xl"
              className=" bg-white rounded-2xl w-10/12 px-4 py-12 items-center"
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
                <Button className=" rounded-xl">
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

      <Drawer
        isOpen={showDocumentVerifyModal}
        onClose={toggleDocumentVerifyModal}
        size="sm"
        anchor="bottom"
      >
        <DrawerBackdrop onPress={toggleDocumentVerifyModal} />
        <DrawerContent className={" rounded-t-2xl h-[40vh]"}>
          <DrawerHeader className="rounded-t-2xl">
            <Box>
              <Heading>Select Document Type</Heading>
              <Text>
                Upload proof of your identity by submitting a document below
              </Text>
            </Box>
          </DrawerHeader>
          <DrawerBody className=" gap-8">
            <Button size="lg" variant="link" className=" justify-start">
              <ButtonIcon as={UserSquare} />
              <ButtonText className=" text-typography-800">
                National ID
              </ButtonText>
            </Button>
            <Button size="lg" variant="link" className=" justify-start">
              <ButtonIcon as={Globe} />
              <ButtonText className=" text-typography-800">Passport</ButtonText>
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
    </>
  );
};
export default HomePage;
