import { View } from "react-native";
import React, { createContext, PropsWithChildren, useContext } from "react";
import { Toast, useToast } from "../ui/toast";
import { Box } from "../ui/box";
import { Center } from "../ui/center";
import { Icon } from "../ui/icon";
import { CheckCircle, CircleX } from "lucide-react-native";
import { Text } from "../ui/text";

type ToastCardPropsT = { message: string; success?: boolean };

const ToastContext = createContext<{
  show(props: ToastCardPropsT): void;
} | null>(null);

export const useToastContext = () => {
  const toast = useContext(ToastContext);
  if (!toast) {
    throw new Error("Must be wrapped in the toast context");
  }
  return toast;
};

const ToastCard = ({ success = true, message }: ToastCardPropsT) => {
  return (
    <Center className=" p-6 gap-6 bg-white rounded-2xl">
      <Icon
        className={`${
          success ? "text-success-500 " : "text-error-500 "
        } w-10 h-10 `}
        as={success ? CheckCircle : CircleX}
      />

      <Text>{message}</Text>
    </Center>
  );
};

const ToastContextProvider = (props: PropsWithChildren) => {
  const toast = useToast();
  function show(props: ToastCardPropsT) {
    toast.show({
      placement: "bottom",
      duration: 3000,
      render: () => {
        return (
          <Toast
            action="muted"
            className="bg-white rounded-2xl w-[85vw]"
            variant="solid"
          >
            <ToastCard {...props} />
          </Toast>
        );
      },
    });
  }
  return (
    <ToastContext.Provider value={{ show }}>
      {props.children}
    </ToastContext.Provider>
  );
};

export default ToastContextProvider;
