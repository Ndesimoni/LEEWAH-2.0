import React, { ComponentProps } from "react";
import { Button, ButtonSpinner } from "../ui/button";

type ButtonProps = ComponentProps<typeof Button>;

interface WithSubmitProps extends ButtonProps {
  isSubmitting: boolean;
}

export function withSubmit<P extends ButtonProps>(
  WrappedButton: React.ComponentType<P>
) {
  return ({
    isSubmitting,
    children,
    isDisabled,
    ...props
  }: WithSubmitProps) => (
    <WrappedButton isDisabled={isDisabled || isSubmitting} {...(props as P)}>
      {children}
      {isSubmitting && <ButtonSpinner />}
    </WrappedButton>
  );
}

export const ButtonWithSubmit = withSubmit(Button);
