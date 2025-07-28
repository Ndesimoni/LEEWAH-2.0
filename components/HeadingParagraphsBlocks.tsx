import { View, Text } from "react-native";
import React from "react";
import { Box } from "./ui/box";
import { Heading } from "./ui/heading";
import { headingParagraphsBlocksT } from "@/types";

const HeadingParagraphsBlocks = ({
  heading,
  paragraphs,
}: headingParagraphsBlocksT) => {
  return (
    <Box className=" gap-4 py-4">
      <Heading size="md">{heading}</Heading>
      {paragraphs.map((paragraph, index) => (
        <Text key={`p-${index}`}>{paragraph}</Text>
      ))}
    </Box>
  );
};

export default HeadingParagraphsBlocks;
