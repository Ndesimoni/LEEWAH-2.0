import React, { use, useEffect } from "react";
import { Box } from "@/components/ui/box";
import { Heading } from "@/components/ui/heading";
import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";
import { Text } from "@/components/ui/text";
import { Button, ButtonIcon, ButtonText } from "@/components/ui/button";
import { ChevronRight } from "lucide-react-native";
import { useDocumentVerificationContext } from "./context/DocumentVerificationProvider";
import { useAppContext } from "@/context/AppContextProvider";

const VerificationCards = () => {
  const { toggleFaceVerifyModal, toggleDocumentVerifyModal } =
    useDocumentVerificationContext();

  const { user } = useAppContext();

  const selfieVerificationState = user?.verifications?.find(
    (item) => item.type === "Selfie"
  )?.status;
  const documentVerificationState = user?.verifications?.find(
    (item) => item.type !== "Selfie"
  )?.status;

  return (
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
            <Text size="md" bold>
              Selfie
            </Text>
            <Text size="sm">Verify your facial id</Text>
          </Box>
          {!selfieVerificationState ? (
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
          ) : (
            <Box
              className={`py-2 px-4 rounded-full ${
                selfieVerificationState === "pending"
                  ? "bg-secondary-50"
                  : selfieVerificationState === "failed"
                  ? "bg-error-50"
                  : "bg-success-50"
              }`}
            >
              <Text
                className={`${
                  selfieVerificationState === "pending"
                    ? "text-secondary-500"
                    : selfieVerificationState === "failed"
                    ? "text-error-500"
                    : "text-success-500"
                }`}
                bold
              >
                {selfieVerificationState}
              </Text>
            </Box>
          )}
        </HStack>
        <HStack
          space="md"
          className=" justify-between items-center p-2 border rounded-md border-typography-100"
        >
          <Box className="gap-1 ">
            <Text size="md" bold>
              Documents
            </Text>
            <Text size="sm">Verify your documents </Text>
          </Box>
          {!documentVerificationState ? (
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
          ) : (
            <Box
              className={`py-2 px-4 rounded-full ${
                documentVerificationState === "pending"
                  ? "bg-secondary-50"
                  : documentVerificationState === "failed"
                  ? "bg-error-50"
                  : "bg-success-50"
              }`}
            >
              <Text
                className={`${
                  documentVerificationState === "pending"
                    ? "text-secondary-500"
                    : selfieVerificationState === "failed"
                    ? "text-error-500"
                    : "text-success-500"
                }`}
                bold
              >
                {documentVerificationState}
              </Text>
            </Box>
          )}
        </HStack>
      </VStack>
    </Box>
  );
};

export default VerificationCards;
