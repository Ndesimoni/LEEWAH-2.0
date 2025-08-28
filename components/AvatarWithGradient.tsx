import { View, Text } from "react-native";
import React from "react";
import { Box } from "./ui/box";
import { LinearGradient } from "expo-linear-gradient";
import { Image } from "./ui/image";
import { Avatar, AvatarFallbackText, AvatarImage } from "./ui/avatar";

const AvatarWithGradient = ({
  url,
  className,
  userName,
}: {
  url?: string;
  className?: string;
  userName?: string;
}) => {
  return (
    <Box className=" w-full aspect-square rounded-full overflow-hidden">
      <LinearGradient
        // Background Linear Gradient
        colors={["#F9C58D", "#60EFFF"]}
        style={{
          width: "100%",
          height: "100%",
          position: "absolute",
        }}
        start={{ x: 0, y: 0.3 }}
      />
      <Box className={`p-1 rounded-full w-full h-full ${className}`}>
        <Avatar className="w-full h-full rounded-full">
          <AvatarFallbackText>{userName ?? ""}</AvatarFallbackText>
          <AvatarImage
            source={{
              uri: url,
            }}
          />
        </Avatar>
      </Box>
    </Box>
  );
};

export default AvatarWithGradient;
