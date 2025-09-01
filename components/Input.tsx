import {
  FormControl,
  FormControlLabel,
  FormControlLabelText,
  FormControlHelper,
  FormControlHelperText,
  FormControlError,
  FormControlErrorIcon,
  FormControlErrorText,
} from "@/components/ui/form-control";
import { AlertCircleIcon, ChevronDown, LucideIcon } from "lucide-react-native";
import {
  Input as GlueInput,
  InputField,
  InputIcon,
} from "@/components/ui/input";
import React, { useState } from "react";
import {
  Controller,
  FieldPath,
  FieldValues,
  Control,
  FieldErrors,
} from "react-hook-form";
import {
  Platform,
  ScrollView,
  TextInputProps,
  TouchableOpacity,
  View,
} from "react-native";
import { Icon, SearchIcon } from "./ui/icon";
import { Pressable } from "./ui/pressable";
import { Box } from "./ui/box";
import Animated, { ZoomInDown, ZoomOutDown } from "react-native-reanimated";
import { Text } from "./ui/text";
import { Portal } from "./ui/portal";
import { Menu, MenuItem, MenuItemLabel } from "./ui/menu";
import { HStack } from "./ui/hstack";
import DateTimePicker from "@react-native-community/datetimepicker";
import { Button, ButtonText } from "./ui/button";

type textInputT = {
  inputType: "text";
  leftIcon?: LucideIcon;
  rightIcon?: LucideIcon;
  leftIconOnpress?: () => void;
  rightIconOnpress?: () => void;
} & Omit<TextInputProps, "value" | "onChangeText">;

type dropDownInputT<T> = {
  inputType: "dropDown";
  placeholder?: string;
  options: { displayText: string; value: T }[];
};

type dateInputT = {
  inputType: "date";
};

interface InputProps<T extends FieldValues, K> {
  control: Control<T>;
  name: FieldPath<T>;
  errors?: FieldErrors<T>;
  label?: string;
  placeholder?: string;
  type: textInputT | dropDownInputT<K> | dateInputT;
  helperText?: string;
  className?: string;
  setvalue?: (name: FieldPath<T>, value: string) => any;
}

const Input = <T extends FieldValues, K extends string>({
  control,
  name,
  errors,
  label = "",
  type,
  helperText = "",
  className,
  setvalue,
}: InputProps<T, K>) => {
  const error = errors?.[name];
  let LeftIcon: LucideIcon | undefined;
  let RightIcon: LucideIcon | undefined;
  if (type.inputType === "text") {
    LeftIcon = type.leftIcon;
    RightIcon = type.rightIcon;
  }

  return (
    <Box>
      <Controller
        control={control}
        name={name}
        render={({ field, formState: { errors } }) => (
          <FormControl isInvalid={!!error} size={"lg"}>
            {label && (
              <FormControlLabel>
                <FormControlLabelText>{label}</FormControlLabelText>
              </FormControlLabel>
            )}

            {type.inputType === "text" && (
              <GlueInput className={className} size="xl">
                {LeftIcon && (
                  <Pressable className="px-2" onPress={type.leftIconOnpress}>
                    <InputIcon as={LeftIcon} />
                  </Pressable>
                )}
                <InputField
                  {...field}
                  {...type}
                  value={field.value}
                  onChangeText={field.onChange}
                />
                {RightIcon && (
                  <Pressable className="px-2" onPress={type.rightIconOnpress}>
                    <InputIcon as={RightIcon} />
                  </Pressable>
                )}
              </GlueInput>
            )}
            {type.inputType === "dropDown" && (
              <Box className="relative">
                <Menu
                  placement="bottom"
                  selectionMode="single"
                  trigger={({ ...triggerProps }) => {
                    return (
                      <Pressable
                        className={`p-3 rounded-md border ${
                          !error ? "border-typography-200" : "border-error-500"
                        }`}
                        {...triggerProps}
                      >
                        <HStack className="justify-between items-center">
                          <Box className="flex-1">
                            <Text
                              size="lg"
                              className={` ${
                                !field.value && "text-typography-500"
                              }  font-medium leading-none capitalize `}
                              numberOfLines={1}
                            >
                              {field.value
                                ? type.options.find(
                                    (item) => item.value == field.value
                                  )?.displayText || field.value
                                : type.placeholder
                                ? type.placeholder
                                : "Select"}
                            </Text>
                          </Box>
                          <View>
                            <Icon
                              className=" text-typography-400"
                              as={ChevronDown}
                            />
                          </View>
                        </HStack>
                      </Pressable>
                    );
                  }}
                  className={"p-4 bg-background-100 max-h-[80vh] "}
                  onSelectionChange={(e) => {
                    if (typeof e !== "string") {
                      e.forEach((item) => {
                        setvalue
                          ? setvalue(name, item.toString())
                          : field.onChange(item.toString());
                      });
                    }
                  }}
                >
                  {type.options.map((item) => (
                    <MenuItem
                      key={item.value}
                      className={`w-[85vw]  ${
                        item.value === field.value && "bg-primary-100"
                      }`}
                      textValue={item.value}
                    >
                      <MenuItemLabel
                        className={` font-medium  ${
                          item.value === field.value && "text-primary-500"
                        }`}
                        size="lg"
                      >
                        {item.displayText}
                      </MenuItemLabel>
                    </MenuItem>
                  ))}
                </Menu>
              </Box>
            )}
            {type.inputType === "date" && (
              <DateInput value={field.value} setValue={field.onChange} />
            )}
            {helperText && !errors[name] && (
              <FormControlHelper>
                <FormControlHelperText>{helperText}</FormControlHelperText>
              </FormControlHelper>
            )}
            {errors[name] && (
              <FormControlError>
                <FormControlErrorIcon as={AlertCircleIcon} />
                <FormControlErrorText>
                  {errors[name].message as string}
                </FormControlErrorText>
              </FormControlError>
            )}
          </FormControl>
        )}
      />
    </Box>
  );
};

const DateInput = ({
  value,
  setValue,
}: {
  value: string;
  setValue: (newValue: string) => void;
}) => {
  const [show, setShow] = useState(false);

  const onChange = (event: unknown, selectedDate?: Date) => {
    const currentDate = selectedDate;
    setShow(false);
    currentDate && setValue(currentDate.toDateString());
  };
  const showDatepicker = () => {
    setShow(true);
  };

  return (
    <Box>
      {Platform.OS === "android" && (
        <>
          <Text size="lg" className="font-medium">
            {new Date(value).toDateString()}
          </Text>

          <Button onPress={showDatepicker} variant="outline">
            <ButtonText>Select Date</ButtonText>
          </Button>
        </>
      )}
      {(show || Platform.OS === "ios") && (
        <DateTimePicker
          testID="dateTimePicker"
          value={new Date(value)}
          mode={"date"}
          is24Hour={true}
          onChange={onChange}
          style={{ width: "100%" }}
          dateFormat="day month year"
          className="w-full border"
        />
      )}
    </Box>
  );
};

export default Input;
