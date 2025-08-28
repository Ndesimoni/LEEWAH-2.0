import { Pressable, SectionList, View } from "react-native";
import React, { useState } from "react";
import Container from "@/components/Container";
import { HStack } from "@/components/ui/hstack";
import { Box } from "@/components/ui/box";
import AvatarWithGradient from "@/components/AvatarWithGradient";
import { Heading } from "@/components/ui/heading";
import { Button, ButtonIcon, ButtonText } from "@/components/ui/button";
import {
  ChevronRight,
  LogOut,
  PenLine,
  TriangleAlert,
} from "lucide-react-native";
import { Text } from "@/components/ui/text";
import { Divider } from "@/components/ui/divider";
import { Icon } from "@/components/ui/icon";
import { childNavMenu, parentNavMenu } from "@/constants";
import { router } from "expo-router";
import { navItem } from "@/types";
import { Modal, ModalBackdrop, ModalContent } from "@/components/ui/modal";
import { VStack } from "@/components/ui/vstack";
import { useAppContext } from "@/context/AppContextProvider";
import { mockImages } from "@/constants/mockedData";

const AccountPage = () => {
  const [showDeletionModal, setShowDeletionModal] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const { user, accountType, setUser } = useAppContext();
  function toggleAccountDeletionModal() {
    setShowDeletionModal(!showDeletionModal);
  }
  function toggleLogoutModal() {
    setShowLogoutModal(!showLogoutModal);
  }

  const isParent = accountType === "parent";

  if (!user) {
    return null;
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
              <AvatarWithGradient className="p-0.5" url={user.profilePicture} />
            </Box>
            <Box className="flex-1 gap-2">
              <Heading size="md" className=" capitalize text-typography-50">
                {user.name}
              </Heading>
              <HStack className=" justify-between items-baseline">
                <Box className=" gap-2">
                  {isParent ? (
                    <>
                      <Text className="text-typography-50">Parent</Text>
                      <Text className="text-typography-50">{user.email}</Text>
                    </>
                  ) : (
                    <>
                      <Text className="text-typography-50">
                        Student - Grade 10
                      </Text>
                      <Text className="text-typography-50">
                        ABC High school
                      </Text>
                    </>
                  )}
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
                    } else if (item.title.toLowerCase() === "logout") {
                      setShowLogoutModal(true);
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
          <ModalContent className={" bottom-10"}>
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
      {true && (
        //@ts-ignore
        <Modal isOpen={showLogoutModal} onClose={toggleLogoutModal}>
          <ModalBackdrop></ModalBackdrop>
          <ModalContent className={" bottom-10"}>
            <VStack
              space="xl"
              className=" bg-white rounded-2xl  px-4 py-12 items-center"
            >
              <Icon
                size="xl"
                className=" w-10 h-10 text-error-500"
                as={LogOut}
              />
              <Heading>
                Are you sure you want to log out from your account?
              </Heading>

              <Box className=" gap-4 py-4 w-full">
                <Button
                  className=" rounded-xl bg-error-100"
                  onPress={() => {
                    setUser(undefined);
                    router.push("/signin");
                    toggleLogoutModal();
                  }}
                >
                  <ButtonText className=" text-error-500">
                    Yes, Log me Out
                  </ButtonText>
                </Button>
                <Button
                  className=" rounded-xl"
                  action="positive"
                  onPress={toggleLogoutModal}
                >
                  <ButtonText>No, don't log me out</ButtonText>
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
