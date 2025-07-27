import { View } from "react-native";
import React from "react";
import { HStack } from "./ui/hstack";
import { Icon } from "./ui/icon";
import { Text } from "./ui/text";
import { Box } from "./ui/box";
import { Progress, ProgressFilledTrack } from "./ui/progress";
import { Button, ButtonIcon, ButtonText } from "./ui/button";
import { BookOpen, ChevronRight, TvMinimalPlay } from "lucide-react-native";
import { router } from "expo-router";

export type LibraryCardPropsT = {
  lastLearnigProgress: number;
  type: "past question" | "lesson";
  id: string;
  subject: string;
  topic: string;
};
const LibraryCard = ({
  lastLearnigProgress,
  type,
  id,
  subject,
  topic,
}: LibraryCardPropsT) => {
  return (
    <Box className="gap-4 p-4 rounded-lg bg-typography-50 border border-typography-100  ">
      <HStack space="md" className=" items-center">
        <Icon
          className=" text-primary-500"
          as={type === "past question" ? BookOpen : TvMinimalPlay}
        />
        <Text size="sm" className=" capitalize">{`${subject} ${type}`}</Text>
      </HStack>
      <HStack space="md" className=" items-center">
        <Box className="w-1/2">
          <Text size="md" numberOfLines={1} bold>
            {topic}
          </Text>
        </Box>
        <Box className="w-1/2 flex flex-row justify-end">
          <Text
            size="sm"
            className=" text-end"
          >{`Progress ${lastLearnigProgress}%`}</Text>
        </Box>
      </HStack>
      <Progress value={lastLearnigProgress} size={"md"}>
        <ProgressFilledTrack />
      </Progress>
      <Button
        size="sm"
        className=" bg-primary-100 rounded-full"
        onPress={() => {
          type === "lesson"
            ? router.push({
                pathname: "/stacks/library/lession",
                params: { id },
              })
            : router.push({
                pathname: "/stacks/past-questions/paper",
                params: { id },
              });
        }}
      >
        <ButtonText className=" text-typography-950">
          Continue reading
        </ButtonText>
        <ButtonIcon
          className=" text-typography-950 bg-primary-200 rounded-full p-2"
          as={ChevronRight}
        />
      </Button>
    </Box>
  );
};

export default LibraryCard;
