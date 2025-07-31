import React, { useState } from "react";
import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import UKFlag from "svg-country-flags/svg/gb.svg";
import FRFlag from "svg-country-flags/svg/fr.svg";
import { HStack } from "@/components/ui/hstack";
import { VStack } from "@/components/ui/vstack";
import { Pressable } from "@/components/ui/pressable";
import { languagesT } from "@/types";
import { languages } from "@/constants";
import { CheckIcon, Icon } from "@/components/ui/icon";
import Container from "@/components/Container";
import { Stack } from "expo-router";

export default function SelectLanguagePage() {
  const [language, setLanguage] = useState<languagesT>("english");
  return (
    <Container className="py-10" full paddingX paddingY>
      <VStack space="3xl">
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
      </VStack>
      <Stack.Screen options={{ title: "Select Language" }} />
    </Container>
  );
}
