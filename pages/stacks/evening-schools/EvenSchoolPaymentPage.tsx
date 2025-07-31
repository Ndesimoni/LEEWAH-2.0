import { View } from "react-native";
import React, { useState } from "react";
import Container from "@/components/Container";
import { Text } from "@/components/ui/text";
import { Button, ButtonText } from "@/components/ui/button";
import { HStack } from "@/components/ui/hstack";
import {
  Checkbox,
  CheckboxIcon,
  CheckboxIndicator,
  CheckboxLabel,
} from "@/components/ui/checkbox";
import PaymentStatementCard from "@/components/PaymentStamentCard";
import { payments } from "../payments/ListPaymentsPage";
import { Check } from "lucide-react-native";
import { Link, router, Stack } from "expo-router";

const EvenSchoolPaymentPage = () => {
  const paymentInfo = payments[0];
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  return (
    <Container className=" gap-6" full paddingX>
      <PaymentStatementCard {...paymentInfo} defualtOpen />
      <Text className=" text-center">
        Before proceeding, please review and accept our terms. Your payment is
        subject to our policies regarding refunds, security and processing fees.
      </Text>
      <HStack>
        <Checkbox
          value="accepted"
          onChange={(e) => {
            setAcceptedTerms(e);
          }}
        >
          <CheckboxIndicator>
            <CheckboxIcon as={Check} />
          </CheckboxIndicator>
          <CheckboxLabel>
            I agree to the{" "}
            <Link href={"/tabs"} className=" font-bold text-primary-500">
              Terms & Conditions
            </Link>
          </CheckboxLabel>
        </Checkbox>
      </HStack>
      <Button
        size="lg"
        className="rounded-xl"
        onPress={() => {
          router.push({
            pathname: "/stacks/payments/select-options",
            params: { subcriptionId: paymentInfo.id },
          });
        }}
        isDisabled={!acceptedTerms}
      >
        <ButtonText>Make Payment</ButtonText>
      </Button>
      <Stack.Screen options={{ title: "School fees" }} />
    </Container>
  );
};

export default EvenSchoolPaymentPage;
