import { View, Text } from "react-native";
import React, { FC, PropsWithChildren } from "react";
import { Button, ButtonGroup, ButtonText } from "./ui/button";

type GroupToggleButtonsT<T extends string> = {
  options: readonly T[];
  selected: T;
  updateFunc(value: T): void;
};

function GroupToggleButtons<T extends string>(
  props: PropsWithChildren & GroupToggleButtonsT<T>
) {
  return (
    <ButtonGroup
      className="p-2 bg-primary-50 rounded-lg items-stretch"
      flexDirection="row"
    >
      {props.options.map((item) => (
        <Button
          key={item}
          size="sm"
          className=" rounded-lg flex-1"
          action={props.selected === item ? "primary" : "default"}
          variant={props.selected === item ? "solid" : "link"}
          onPress={() => props.updateFunc(item)}
        >
          <ButtonText
            className={` capitalize ${
              props.selected !== item && "text-typography-700"
            }`}
          >
            {item}
          </ButtonText>
        </Button>
      ))}
    </ButtonGroup>
  );
}

export default GroupToggleButtons;
