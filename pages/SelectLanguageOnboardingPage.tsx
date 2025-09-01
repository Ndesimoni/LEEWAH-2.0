import {
  Button,
  ButtonText,
  ButtonSpinner,
  ButtonIcon,
} from "@/components/ui/button";
import React, { useState } from "react";
import Gradient from "@/assets/Icons/Gradient";
import DocumentData from "@/assets/Icons/DocumentData";
import LightBulbPerson from "@/assets/Icons/LightbulbPerson";
import Rocket from "@/assets/Icons/Rocket";
import Logo from "@/assets/Icons/Logo";
import { Box } from "@/components/ui/box";
import { ScrollView } from "react-native";
import { Text } from "@/components/ui/text";
import { Link, router, useLocalSearchParams } from "expo-router";
import UKFlag from "svg-country-flags/svg/gb.svg";
import FRFlag from "svg-country-flags/svg/fr.svg";
import Translate from "@/assets/images/translate.svg";
import { SafeAreaView } from "react-native-safe-area-context";
import { Image } from "@/components/ui/image";
import { HStack } from "@/components/ui/hstack";
import { VStack } from "@/components/ui/vstack";
import { Heading } from "@/components/ui/heading";
import { Pressable } from "@/components/ui/pressable";
import { languagesT } from "@/types";
import { languages } from "@/constants";
import { CheckIcon, Icon } from "@/components/ui/icon";
import Container from "@/components/Container";
import { useAppContext } from "@/context/AppContextProvider";
export default function SelectLanguageOnboardingPage() {
  const { back } = useLocalSearchParams<{ back?: string }>();
  const { language, setLanguage } = useAppContext();
  return (
    <Container className="py-10" full paddingX>
      <SafeAreaView>
        <VStack space="3xl">
          <Translate />
          <Box className=" gap-2">
            <Heading size="2xl">Select language</Heading>
            <Text>Please select your preferred language.</Text>
          </Box>
          <Box className=" gap-4">
            {languages.map((item) => (
              <Pressable
                key={item}
                className={`p-2 border  ${
                  item == language
                    ? "border-primary-400 rounded-2xl"
                    : "border-transparent"
                }`}
                onPress={() => {
                  setLanguage(item);
                }}
              >
                <HStack space="md" className="items-center justify-between">
                  <HStack space="md" className=" items-center">
                    {item === "english" ? (
                      <UKFlag width={32} height={23} />
                    ) : (
                      <FRFlag width={32} height={23} />
                    )}
                    <Box>
                      <Text className=" capitalize">{item}</Text>
                    </Box>
                  </HStack>
                  {item === language && (
                    <Box>
                      <Icon className=" text-primary-400" as={CheckIcon} />
                    </Box>
                  )}
                </HStack>
              </Pressable>
            ))}
          </Box>
          <Button
            action={"primary"}
            variant={"solid"}
            size={"xl"}
            isDisabled={language === undefined}
            className=" rounded-2xl"
            onPress={() => {
              back ? router.back() : router.push("/location");
            }}
          >
            <ButtonText>Next</ButtonText>
          </Button>
        </VStack>
      </SafeAreaView>
    </Container>
  );
}
