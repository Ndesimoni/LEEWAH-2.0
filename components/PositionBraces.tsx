import { View, Text } from "react-native";
import React, { FC, PropsWithChildren } from "react";
import { Box } from "./ui/box";

const PositionBraces: FC<PropsWithChildren & { className: string }> = ({
  children,
  className,
}) => {
  return (
    <Box
      className={` flex justify-center items-center relative w-full ${className}`}
    >
      {children}
      <Box className="w-12 h-12 border-l border-t  rounded-t-xl border-typography-300 absolute left-0 top-0"></Box>
      <Box className="w-12 h-12 border-r border-t  rounded-t-xl border-typography-300 absolute right-0 top-0"></Box>
      <Box className="w-12 h-12 border-l border-b  rounded-b-xl border-typography-300 absolute left-0 bottom-0"></Box>
      <Box className="w-12 h-12 border-r border-b  rounded-b-xl border-typography-300 absolute right-0 bottom-0"></Box>
    </Box>
  );
};

export default PositionBraces;
