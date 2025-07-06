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
import { AlertCircleIcon, LucideIcon } from "lucide-react-native";
import {
  Input as GlueInput,
  InputField,
  InputIcon,
} from "@/components/ui/input";
import React from "react";
import {
  Controller,
  FieldPath,
  FieldValues,
  Control,
  FieldErrors,
} from "react-hook-form";
import { TextInputProps } from "react-native";
import { SearchIcon } from "./ui/icon";
import { Pressable } from "./ui/pressable";

interface InputProps<T extends FieldValues> {
  control: Control<T>;
  name: FieldPath<T>;
  errors?: FieldErrors<T>;
  label?: string;
  placeholder?: string;
  type: {
    inputType: "text";
    leftIcon?: LucideIcon;
    rightIcon?: LucideIcon;
    leftIconOnpress?: () => void;
    rightIconOnpress?: () => void;
  } & Omit<TextInputProps, "value" | "onChangeText">;
  helperText?: string;
  className?: string;
}

const Input = <T extends FieldValues>({
  control,
  name,
  errors,
  label = "",
  type,
  helperText = "",
  className,
}: InputProps<T>) => {
  const error = errors?.[name];
  let LeftIcon = type.leftIcon;
  let RightIcon = type.rightIcon;
  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => (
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
          {helperText && !error && (
            <FormControlHelper>
              <FormControlHelperText>{helperText}</FormControlHelperText>
            </FormControlHelper>
          )}
          {error && (
            <FormControlError>
              <FormControlErrorIcon as={AlertCircleIcon} />
              <FormControlErrorText>
                {error.message as string}
              </FormControlErrorText>
            </FormControlError>
          )}
        </FormControl>
      )}
    />
  );
};
export default Input;
