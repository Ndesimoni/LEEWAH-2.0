import { View } from "react-native";
import React from "react";
import { HStack } from "./ui/hstack";
import { Box } from "./ui/box";
import { PastQuestionT } from "@/types";
import { Text } from "./ui/text";
import { Icon } from "./ui/icon";
import { Dot, FolderDown } from "lucide-react-native";
import { Button, ButtonIcon } from "./ui/button";

const SavedPaperCard = (props: PastQuestionT & { purchasedDate: string }) => {
  return (
    <HStack
      className=" p-4 rounded-xl bg-primary-50/50 justify-between items-center"
      space="md"
    >
      <Box className="flex-1">
        <Text size="lg" className=" capitalize" bold>{`${props.subject} ${
          props.year
        } ${props.paper ? `paper ${props.paper}` : ""}`}</Text>
        <HStack className=" items-center" space="xl">
          <Text className=" capitalize text-typography-600">
            {props.subject}
          </Text>
          <HStack className=" items-center">
            <Icon className=" capitalize text-typography-600" as={Dot} />
            <Text className=" capitalize text-typography-600">
              Purchased on
            </Text>
          </HStack>
        </HStack>
        <Text size="sm">{props.purchasedDate}</Text>
      </Box>
      <Button size="xl" variant="link">
        <ButtonIcon as={FolderDown} />
      </Button>
    </HStack>
  );
};

export default SavedPaperCard;
