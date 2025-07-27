import { View } from "react-native";
import React from "react";
import { HStack } from "./ui/hstack";
import { Text } from "./ui/text";
import { Icon } from "./ui/icon";
import { TrendingDown, TrendingUp } from "lucide-react-native";
import { Box } from "./ui/box";

export type AcademicProgressBySubjectPropsT = {
  subject: string;
  previousMark: number;
  latestMark: number;
};
const AcademicProgressBySubject = (props: AcademicProgressBySubjectPropsT) => {
  const positiveProgress = props.latestMark - props.previousMark > 0;
  return (
    <Box className="flex flex-row">
      <Box className=" flex-1" style={{ width: "33.3%" }}>
        <Text numberOfLines={1}>{props.subject}</Text>
      </Box>
      <Box className=" flex-1">
        <Text
          className={`text-center ${
            positiveProgress ? "text-success-500" : "text-error-500"
          }`}
          bold
        >
          {props.latestMark}%
        </Text>
      </Box>
      <HStack space="sm" className=" flex-1 items-center  justify-end ">
        <Icon
          className={`${
            positiveProgress ? "text-success-500" : "text-error-500"
          }`}
          as={positiveProgress ? TrendingUp : TrendingDown}
        />
        <Text>{Math.abs(props.latestMark - props.previousMark)}%</Text>
      </HStack>
    </Box>
  );
};

export default AcademicProgressBySubject;
