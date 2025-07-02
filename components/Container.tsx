import { View, Text } from "react-native";
import React from "react";

const Container = ({
  full,
  paddingX,
  children,
  className,
}: {
  full?: boolean;
  paddingX?: boolean;
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <View
      className={`${full && "flex-1"} ${paddingX && " p-5"} ${className ?? ""}`}
    >
      {children}
    </View>
  );
};

export default Container;
