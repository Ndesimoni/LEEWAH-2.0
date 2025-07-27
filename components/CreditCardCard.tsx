import { Button, ButtonText } from "@/components/ui/button";
import { Box } from "@/components/ui/box";
import { HStack } from "@/components/ui/hstack";
import { Text } from "@/components/ui/text";
import { Icon, AddIcon, GlobeIcon, SettingsIcon } from "@/components/ui/icon";
import { Center } from "@/components/ui/center";
import { Menu, MenuItem, MenuItemLabel } from "@/components/ui/menu";
import { PaintBucket, PuzzleIcon } from "lucide-react-native";

import { View, Pressable, TouchableOpacity } from "react-native";
import React from "react";
import {
  ChevronDown,
  ChevronRight,
  EllipsisVertical,
} from "lucide-react-native";
import Mastercard from "@/assets/images/mastercard.svg";
import { creditCardT } from "@/types";
const CreditCardCard = (
  props: creditCardT & {
    className?: string;
    onPress?: VoidFunction;
    chevronRight?: boolean;
    edits?: {
      title: string;
      onPress: VoidFunction;
      danger?: boolean;
    }[];
  }
) => {
  return (
    <Pressable
      className={`p-2 rounded-xl bg-background-200 relative ${props.className} `}
      onPress={props.onPress}
    >
      <HStack className=" items-center justify-between" space="sm">
        <HStack className=" items-center" space="md">
          <Mastercard />
          <Box>
            <Text>
              {props.number.slice(0, 5)} **** **** {props.number.slice(12)}
            </Text>
            <Text className=" capitalize">{props.type}</Text>
          </Box>
        </HStack>
        <HStack className=" items-center" space="md">
          {props.isDefault && (
            <Text className="text-primary-500" size="sm">
              Default
            </Text>
          )}
          {!props.edits ? (
            <Icon as={props.chevronRight ? ChevronRight : ChevronDown} />
          ) : (
            <Menu
              placement={"bottom left"}
              trigger={({ ...triggerProps }) => {
                return (
                  <TouchableOpacity {...triggerProps}>
                    <Icon as={EllipsisVertical} />
                  </TouchableOpacity>
                );
              }}
            >
              {props.edits.map((item) => (
                <MenuItem
                  key={item.title}
                  textValue="Community"
                  onPress={item.onPress}
                >
                  <MenuItemLabel
                    size="sm"
                    className={`${item.danger && "text-error-500"}`}
                  >
                    {item.title}
                  </MenuItemLabel>
                </MenuItem>
              ))}
            </Menu>
          )}
        </HStack>
      </HStack>
    </Pressable>
  );
};
export default CreditCardCard;
