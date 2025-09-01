import { View } from "react-native";
import React, { useState } from "react";
import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import { HStack } from "@/components/ui/hstack";
import { Heading } from "@/components/ui/heading";
import { SafeAreaView } from "react-native-safe-area-context";
import { ScrollView } from "react-native";
import { Button, ButtonText } from "@/components/ui/button";
import {
  Checkbox,
  CheckboxIndicator,
  CheckboxLabel,
} from "@/components/ui/checkbox";
import { Icon } from "@/components/ui/icon";
import { Check } from "lucide-react-native";
import { useAppContext } from "@/context/AppContextProvider";
import { router, Stack } from "expo-router";

type termsSectionT = { title: string; texts: string[] };

const terms: termsSectionT[] = [
  {
    title: "Introduction",
    texts: [
      "Welcome to LEWAH! These Terms & Conditions govern the use of our platform for processing school fee payments. By using this service, you agree to abide by the following terms.",
    ],
  },
  {
    title: "Payment Processing & Security",
    texts: [
      "All transactions are securely processed through our trusted payment providers.",
      "Accepted payment methods include Card (Visa/Mastercard), Orange Mobile Money, and MTN MoMo.",
      "LEWAH does not store sensitive financial information such as card details.",
      "Payment processing may take 1–2 days depending on the method chosen.",
    ],
  },
  {
    title: "Refund & Cancellation policy",
    texts: [
      "Payments made through LEWAH are final and non-refundable, except in cases of:",
      "✅ Overpayment – If a user mistakenly pays more than the required fee, they may request a refund for the excess amount.",
      "✅ Transaction Failure – If a payment is deducted but not successfully processed, a refund may be issued after verification.",
      "Refund requests must be made within 7 days of the transaction.",
      "Schools and educational institutions determine their own refund policies, which users should check before making payments.",
    ],
  },
  {
    title: "User Responsibilities",
    texts: [
      "Users must ensure that correct student details are entered before making payments.",
      "LEWAH is not responsible for payments sent to the wrong school account due to user error.",
      "Users must keep their login details secure and not share sensitive information with anyone.",
      "Any attempt to fraudulently reverse payments or misuse the system may result in legal action.",
    ],
  },
  {
    title: "Legal Compliance",
    texts: [
      "LEWAH complies with financial regulations in all supported regions.",
      "Users must not engage in illegal activities, including money laundering or fraudulent transactions.",
      "Any disputes will be handled in accordance with the laws of the user's country of operation.",
    ],
  },
  {
    title: "Contact Information",
    texts: [
      "For support or inquiries regarding payments, refunds, or security:",
      "📧 Email: support@lewah.com",
      "📞 Phone: 000000000",
      "📍 Office: 123 EduTech Street",
    ],
  },
];

const TermsAndConditionsPage = () => {
  const { user, setUser } = useAppContext();
  const [acceptedTerms, setAcceptedTerms] = useState(user?.acceptedTerms);
  return (
    <>
      <SafeAreaView edges={["bottom"]}>
        <ScrollView>
          {terms.map((item, index) => (
            <TermSection key={`${index}-term`} index={index} {...item} />
          ))}
          <Box className="gap-4 p-4">
            <Checkbox
              value="agreed"
              onChange={(e) => {
                setAcceptedTerms(e);
              }}
            >
              <CheckboxIndicator>
                <Icon as={Check} className="text-typography-0" />
              </CheckboxIndicator>
              <CheckboxLabel>I agree to terms and conditions</CheckboxLabel>
            </Checkbox>
            <Button
              className="bg-transparent border border-typography-100"
              onPress={() => {
                user && setUser({ ...user, acceptedTerms });
                router.back();
              }}
            >
              <ButtonText className=" text-typography-800">Continue</ButtonText>
            </Button>
            <Button
              action={"negative"}
              className="bg-transparent border border-typography-100"
              onPress={() => {
                user && setUser({ ...user, acceptedTerms: false });
                router.back();
              }}
            >
              <ButtonText className=" text-typography-800">Cancel</ButtonText>
            </Button>
          </Box>
        </ScrollView>
      </SafeAreaView>
      <Stack.Screen
        options={{
          headerShown: true,
          title: "Terms and conditions",
          headerBackVisible: true,
        }}
      />
    </>
  );
};

export const TermSection = ({
  index,
  texts,
  title,
}: { index: number } & termsSectionT) => (
  <Box className="border-y border-typography-100 p-4">
    <HStack space="sm" className=" items-baseline">
      <Heading size="md">{`${index + 1}.`}</Heading>
      <Heading className=" capitalize">{title}</Heading>
    </HStack>
    {texts.map((item, index) => (
      <Text key={index}>{item}</Text>
    ))}
  </Box>
);

export default TermsAndConditionsPage;
