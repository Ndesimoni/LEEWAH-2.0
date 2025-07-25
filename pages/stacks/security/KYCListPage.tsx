import { View } from "react-native";
import React from "react";
import Container from "@/components/Container";
import { Box } from "@/components/ui/box";
import { Heading } from "@/components/ui/heading";
import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";
import { Text } from "@/components/ui/text";
import { Button, ButtonIcon, ButtonText } from "@/components/ui/button";
import { ChevronRight } from "lucide-react-native";
import VerificationCards from "@/components/VerificationCards";
import VerificationOptionsPopOvers from "@/components/VerificationOptionsPopOvers";

const KYCListPage = () => {
  return (
    <Container full paddingX paddingY>
      <VerificationCards />

      <VerificationOptionsPopOvers />
    </Container>
  );
};

export default KYCListPage;
