import { View } from "react-native";
import React from "react";
import { HStack } from "./ui/hstack";
import { Pressable } from "./ui/pressable";
import { Avatar, AvatarFallbackText, AvatarImage } from "./ui/avatar";
import { Box } from "./ui/box";
import { Icon } from "./ui/icon";
import { Star } from "lucide-react-native";
import { tutorT } from "@/types";
import { Text } from "./ui/text";
import { Image } from "./ui/image";
import { Heading } from "./ui/heading";
import { router } from "expo-router";

const TutorCard = (props: tutorT & { horizontal?: boolean }) => {
  return (
    <Pressable
      className={
        !props.horizontal
          ? " border border-typography-200 p-4 rounded-2xl"
          : undefined
      }
      onPress={() => {
        !props.horizontal &&
          router.push({
            pathname: "/stacks/tutors/details",
            params: { id: props.id },
          });
      }}
    >
      {props.horizontal ? (
        <Box className=" gap-4">
          <HStack space="md">
            <Box className=" w-20 aspect-square">
              <Image
                source={{ uri: props.tutorPicture }}
                size="full"
                className=" rounded-2xl"
                alt="tutor image"
              />
            </Box>
            <Box className=" flex-1 gap-1 ">
              <Text className=" capitalize" bold>
                {props.tutorName}
              </Text>
              <Text>{props.certification}</Text>
              <Text>{`${props.experience}+ years experience`}</Text>
            </Box>
            <HStack space="sm">
              <Icon
                className=" text-secondary-600 fill-secondary-600"
                as={Star}
              />
              <Text>{props.rating}</Text>
            </HStack>
          </HStack>
          <Heading size="sm" className="text-typography-500 uppercase">
            Subjects
          </Heading>
          <HStack space="md">
            {props.subjects.map((item, index) => (
              <Box
                key={item}
                className={`py-1 px-2 rounded-full ${
                  index % 2 ? "bg-primary-50" : "bg-secondary-50"
                }  `}
              >
                <Text className=" capitalize">{item}</Text>
              </Box>
            ))}
          </HStack>
        </Box>
      ) : (
        <>
          <HStack className=" items-center justify-between" space="md">
            <Avatar size={"sm"}>
              <AvatarFallbackText>{props.tutorName}</AvatarFallbackText>
              <AvatarImage
                source={{
                  uri: props.tutorPicture,
                }}
              />
            </Avatar>
            <Box className="flex-1">
              <Text className=" capitalize" bold>
                {props.tutorName}
              </Text>
            </Box>
            <HStack space="sm">
              <Icon
                className=" text-secondary-600 fill-secondary-600"
                as={Star}
              />
              <Text>{props.rating}</Text>
            </HStack>
          </HStack>
          <Box className=" gap-2 py-1">
            <Text>{props.certification}</Text>
            <Text>{`${props.experience}+ years experience`}</Text>
          </Box>
          <HStack space="md">
            {props.subjects.map((item, index) => (
              <Box
                key={item}
                className={`py-1 px-2 rounded-full ${
                  index % 2 ? "bg-primary-50" : "bg-secondary-50"
                }  `}
              >
                <Text className=" capitalize">{item}</Text>
              </Box>
            ))}
          </HStack>
        </>
      )}
    </Pressable>
  );
};

export default TutorCard;
