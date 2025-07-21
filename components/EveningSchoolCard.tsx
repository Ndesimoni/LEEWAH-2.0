import { View } from "react-native";
import React from "react";
import { VStack } from "./ui/vstack";
import { HStack } from "./ui/hstack";
import { Image } from "./ui/image";
import { Box } from "./ui/box";
import { Text } from "./ui/text";
import { Icon } from "./ui/icon";
import { MapPin, Star } from "lucide-react-native";
import { schoolT } from "@/types";

const EveningSchoolCard = ({
  school,
  withImage,
}: {
  school: schoolT;
  withImage?: boolean;
}) => {
  return (
    <VStack space="xs" className=" py-4 border-b border-typography-400/20">
      <HStack space="md" className=" items-start justify-between">
        {withImage && (
          <Image
            size="sm"
            className="rounded-lg"
            source={{
              uri: school.image,
            }}
            alt="School image"
          />
        )}
        <Box className="flex-1 gap-2">
          <Text size={!withImage ? "md" : "lg"} bold>
            {school.name}{" "}
          </Text>
          <HStack space="sm">
            <Icon as={MapPin} className=" text-typography-600" />
            <Text className=" text-typography-600">{school.location}</Text>
          </HStack>
        </Box>
        <HStack className=" items-center">
          <Icon className=" text-secondary-700 fill-secondary-700" as={Star} />
          <Text>{school.rating}</Text>
        </HStack>
      </HStack>
      <HStack space="sm">
        {school.tags.map((item) => (
          <Box key={item} className=" py-1 px-2 rounded-full bg-primary-100">
            <Text size="sm" className=" capitalize">
              {item}
            </Text>
          </Box>
        ))}
      </HStack>
    </VStack>
  );
};

export default EveningSchoolCard;
