import { View } from "react-native";
import React from "react";
import { HStack } from "./ui/hstack";
import { Box } from "./ui/box";
import AvatarWithGradient from "./AvatarWithGradient";
import { Heading } from "./ui/heading";
import { Text } from "./ui/text";
import { Button, ButtonIcon } from "./ui/button";
import { PenLine } from "lucide-react-native";

const ProfileCard = ({
  className,
  withEditButton,
  textClassName,
}: {
  className?: string;
  textClassName?: string;
  withEditButton?: boolean;
}) => {
  return (
    <HStack
      className={` p-4 rounded-xl bg-primary-500 items-center ${className}`}
      space="md"
    >
      <Box className=" w-[65px] aspect-square">
        <AvatarWithGradient
          className="p-0.5"
          url="https://images.unsplash.com/photo-1585850728611-dd6ba5c490fc?q=80&w=386&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        />
      </Box>
      <Box className="flex-1 gap-2">
        <Heading
          size="md"
          className={`capitalize text-typography-50  ${textClassName} `}
        >
          Wale Eyol
        </Heading>
        <HStack className=" justify-between items-baseline">
          <Box className=" gap-2">
            <Text className={`text-typography-50  ${textClassName} `}>
              Student - Grade 10
            </Text>
            <Text className={`text-typography-50  ${textClassName} `}>
              ABC High school
            </Text>
          </Box>
          {withEditButton && (
            <Button variant="link">
              <ButtonIcon className=" text-typography-50" as={PenLine} />
            </Button>
          )}
        </HStack>
      </Box>
    </HStack>
  );
};

export default ProfileCard;
