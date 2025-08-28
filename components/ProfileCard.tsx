import { View } from "react-native";
import React from "react";
import { HStack } from "./ui/hstack";
import { Box } from "./ui/box";
import AvatarWithGradient from "./AvatarWithGradient";
import { Heading } from "./ui/heading";
import { Text } from "./ui/text";
import { Button, ButtonIcon } from "./ui/button";
import { PenLine } from "lucide-react-native";
import { userT } from "@/types";

const ProfileCard = ({
  className,
  withEditButton,
  textClassName,
  user,
}: {
  className?: string;
  textClassName?: string;
  withEditButton?: boolean;
  user: userT;
}) => {
  return (
    <HStack
      className={` p-4 rounded-xl bg-primary-500 items-center ${className}`}
      space="md"
    >
      <Box className=" w-[65px] aspect-square">
        <AvatarWithGradient className="p-0.5" url={user.profilePicture} />
      </Box>
      <Box className="flex-1 gap-2">
        <Heading
          size="md"
          className={`capitalize text-typography-50  ${textClassName} `}
        >
          {user.name}
        </Heading>
        <HStack className=" justify-between items-baseline">
          <Box className=" gap-2">
            <Text className={`text-typography-50  ${textClassName} `}>
              Student - {user.student?.grade}
            </Text>
            <Text className={`text-typography-50  ${textClassName} `}>
              {user.school?.name}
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
