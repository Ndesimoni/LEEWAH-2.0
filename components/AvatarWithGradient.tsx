import { View, Text } from "react-native";
import React from "react";
import { Box } from "./ui/box";
import { LinearGradient } from "expo-linear-gradient";
import { Image } from "./ui/image";

const AvatarWithGradient = ({
  url,
  className,
}: {
  url: string;
  className?: string;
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
        <Image
          source={{ uri: url }}
          className="w-full h-full rounded-full"
          alt={"selfie"}
        />
      </Box>
    </Box>
  );
};

export default AvatarWithGradient;
