import {
  Button,
  ButtonText,
  ButtonSpinner,
  ButtonIcon,
} from "@/components/ui/button";
import React from "react";
import Gradient from "@/assets/Icons/Gradient";
import DocumentData from "@/assets/Icons/DocumentData";
import LightBulbPerson from "@/assets/Icons/LightbulbPerson";
import Rocket from "@/assets/Icons/Rocket";
import Logo from "@/assets/Icons/Logo";
import { Box } from "@/components/ui/box";
import { ScrollView } from "react-native";
import { Text } from "@/components/ui/text";
import { Link } from "expo-router";
import CM from "@/country-flags/svg/cm.svg";
export default function Home() {
  return (
    <Box className="flex-1">
      <Box className="w-[30] h-[30] overflow-hidden rounded-full border">
        <CM width={40} height={40} />
      </Box>

      <Button action={"primary"} size={"md"} disabled={true}>
        <ButtonText>Hello World</ButtonText>
      </Button>
      <Button
        action={"primary"}
        variant={"solid"}
        size={"md"}
        isDisabled={true}
      >
        <ButtonText>Hello World</ButtonText>
      </Button>
    </Box>
  );
}
