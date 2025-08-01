import { View, Text } from "react-native";
import React from "react";

const Container = ({
  full,
  paddingX,
  paddingY,
  children,
  className,
}: {
  full?: boolean;
  paddingX?: boolean;
  paddingY?: boolean;
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <View
      className={`${full && "flex-1"} ${paddingX && " px-6"}  ${
        paddingY && " py-5"
      } ${className ?? ""}`}
    >
      {children}
    </View>
  );
};

export default Container;
