import { View, Text, ScrollView } from "react-native";
import React from "react";
import Container from "@/components/Container";
import { Redirect, Stack, useLocalSearchParams } from "expo-router";
import { tutors } from "./TutorsListPage";
import TutorCard from "@/components/TutorCard";
import { Box } from "@/components/ui/box";
import { Button, ButtonText } from "@/components/ui/button";
import { Heading } from "@/components/ui/heading";

const TutorPage = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const tutor = tutors.find((item) => item.id === id);
  if (!tutor) {
    return <Redirect href={".."} />;
  }
  return (
    <Container full paddingX paddingY>
      <TutorCard {...tutor} horizontal />
      <ScrollView className=" flex-1 py-4">
        <Heading size="sm" className="text-typography-500 uppercase">
          About
        </Heading>
        <Text>{tutor.about}</Text>
      </ScrollView>
      <Box className=" py-4 gap-4">
        <Button size="lg">
          <ButtonText>Request Virtual Tutoring</ButtonText>
        </Button>
        <Button size="lg" variant="outline">
          <ButtonText>Request Physical Tutoring</ButtonText>
        </Button>
      </Box>
      <Stack.Screen options={{ title: "Find a tutor" }} />
    </Container>
  );
};

export default TutorPage;
