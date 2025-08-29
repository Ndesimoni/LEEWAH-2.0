import { View, Text, Pressable } from "react-native";
import React, { useEffect } from "react";
import { Modal, ModalBackdrop, ModalContent } from "./ui/modal";
import { VStack } from "./ui/vstack";
import { Icon } from "./ui/icon";
import {
  FileText,
  Globe,
  Info,
  LucideIcon,
  UserSquare,
} from "lucide-react-native";
import { Heading } from "./ui/heading";
import { Box } from "./ui/box";
import { Button, ButtonIcon, ButtonText } from "./ui/button";
import { router } from "expo-router";
import {
  Drawer,
  DrawerBackdrop,
  DrawerBody,
  DrawerContent,
  DrawerHeader,
} from "./ui/drawer";
import { useDocumentVerificationContext } from "./context/DocumentVerificationProvider";
import { documentVerificationTypesT } from "@/types";

const documentVerificationInfo: {
  type: documentVerificationTypesT;
  icon: LucideIcon;
}[] = [
  {
    type: "National ID",
    icon: UserSquare,
  },
  {
    type: "Passport",
    icon: Globe,
  },
  {
    type: "Driver's License",
    icon: FileText,
  },
];

const VerificationOptionsPopOvers = () => {
  const {
    showFaceVerifyModal,
    showDocumentVerifyModal,
    toggleFaceVerifyModal,
    toggleDocumentVerifyModal,
  } = useDocumentVerificationContext();

  return (
    <>
      {true && (
        //@ts-ignore
        <Modal isOpen={showFaceVerifyModal} onClose={toggleFaceVerifyModal}>
          <ModalBackdrop></ModalBackdrop>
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
          <DrawerBackdrop />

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
              {documentVerificationInfo.map((item) => {
                return (
                  <Button
                    size="lg"
                    key={item.type}
                    variant="link"
                    className=" justify-start"
                    onPress={() => {
                      router.push({
                        pathname: "/stacks/document-verification",
                        params: { docType: item.type },
                      });
                      toggleDocumentVerifyModal();
                    }}
                  >
                    <ButtonIcon as={item.icon} />
                    <ButtonText className=" text-typography-800">
                      {item.type}
                    </ButtonText>
                  </Button>
                );
              })}
            </DrawerBody>
          </DrawerContent>
        </Drawer>
      )}
    </>
  );
};

export default VerificationOptionsPopOvers;
