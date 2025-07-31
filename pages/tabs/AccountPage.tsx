import { Pressable, SectionList, View } from "react-native";
import React, { useState } from "react";
import Container from "@/components/Container";
import { HStack } from "@/components/ui/hstack";
import { Box } from "@/components/ui/box";
import AvatarWithGradient from "@/components/AvatarWithGradient";
import { Heading } from "@/components/ui/heading";
import { Button, ButtonIcon, ButtonText } from "@/components/ui/button";
import { ChevronRight, PenLine, TriangleAlert } from "lucide-react-native";
import { Text } from "@/components/ui/text";
import { Divider } from "@/components/ui/divider";
import { Icon } from "@/components/ui/icon";
import { childNavMenu, isParent, parentNavMenu } from "@/constants";
import { router } from "expo-router";
import { navItem } from "@/types";
import { Modal, ModalBackdrop, ModalContent } from "@/components/ui/modal";
import { VStack } from "@/components/ui/vstack";

const AccountPage = () => {
  const [showDeletionModal, setShowDeletionModal] = useState(false);
  function toggleAccountDeletionModal() {
    setShowDeletionModal(!showDeletionModal);
  }
  return (
    <>
      <Container full>
        <Container paddingX className=" gap-2">
          <HStack
            className=" p-4 rounded-xl bg-primary-500 items-center"
            space="md"
          >
            <Box className=" w-[65px] aspect-square">
              <AvatarWithGradient
                className="p-0.5"
                url="https://images.unsplash.com/photo-1585850728611-dd6ba5c490fc?q=80&w=386&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              />
            </Box>
            <Box className="flex-1 gap-2">
              <Heading size="md" className=" capitalize text-typography-50">
                Wale Eyol
              </Heading>
              <HStack className=" justify-between items-baseline">
                <Box className=" gap-2">
                  <Text className="text-typography-50">Student - Grade 10</Text>
                  <Text className="text-typography-50">ABC High school</Text>
                </Box>
                <Button
                  variant="link"
                  onPress={() => {
                    router.push({
                      pathname: "/stacks/account/edit-profile",
                      params: {
                        ...(!isParent ? { studentId: "abc" } : {}),
                      },
                    });
                  }}
                >
                  <ButtonIcon className=" text-typography-50" as={PenLine} />
                </Button>
              </HStack>
            </Box>
          </HStack>
          <HStack className=" p-4  rounded-lg bg-success-100 items-center justify-between">
            <Text className=" text-typography-900" bold>
              128 days till plan expires
            </Text>
            <Text className=" text-success-500" bold>
              Active
            </Text>
          </HStack>
        </Container>

        <SectionList
          className="my-2 bg-background-100"
          sections={isParent ? parentNavMenu : childNavMenu}
          renderSectionHeader={(info) => (
            <Box className="py-2 gap-2 bg-background-100">
              <Divider className="my-1" />
              <Container paddingX>
                <Heading size="sm" className=" text-typography-500">
                  {info.section.title}
                </Heading>
              </Container>
            </Box>
          )}
          renderItem={(info) => {
            const { item } = info;
            const ItemIcon = info.item.icon;
            return (
              <Pressable
                className="py-2"
                onPress={() => {
                  if ("link" in item) {
                    router.push(item.link);
                  } else if (item.action) {
                    if (item.title.toLowerCase() === "delete account") {
                      setShowDeletionModal(true);
                    } else {
                      item.action();
                    }
                  }
                }}
              >
                <Container paddingX>
                  <HStack space="md">
                    <Icon
                      className={`${
                        //@ts-ignore
                        item.danger ? "text-error-500" : "text-primary-500"
                      }`}
                      as={ItemIcon}
                    />
                    <HStack className="items-center justify-between  flex-1">
                      <Text
                        className={`${
                          //@ts-ignore
                          item.danger && "text-error-500"
                        }`}
                      >
                        {item.title}
                      </Text>
                      <Icon
                        className={`${
                          //@ts-ignore
                          item.danger ? "text-error-500" : "text-primary-500"
                        }`}
                        as={ChevronRight}
                      />
                    </HStack>
                  </HStack>
                </Container>
              </Pressable>
            );
          }}
          stickyHeaderHiddenOnScroll={true}
          showsVerticalScrollIndicator={false}
        />
      </Container>
      {true && (
        //@ts-ignore
        <Modal isOpen={showDeletionModal} onClose={toggleAccountDeletionModal}>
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
                className=" w-10 h-10 text-error-500"
                as={TriangleAlert}
              />
              <Heading>Are you sure you want to delete your account?</Heading>

              <Box className=" gap-4 py-4 w-full">
                <Button
                  className=" rounded-xl bg-error-100"
                  onPress={() => {
                    router.push("/stacks/security/delete-account");
                    toggleAccountDeletionModal();
                  }}
                >
                  <ButtonText className=" text-error-500">
                    Yes, delete my account
                  </ButtonText>
                </Button>
                <Button
                  className=" rounded-xl"
                  variant="link"
                  onPress={toggleAccountDeletionModal}
                >
                  <ButtonText>No, don't delete my account</ButtonText>
                </Button>
              </Box>
            </VStack>
          </ModalContent>
        </Modal>
      )}
    </>
  );
};

export default AccountPage;
