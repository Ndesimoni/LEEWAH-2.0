import { View } from "react-native";
import React from "react";
import { Button, ButtonText } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { Box } from "@/components/ui/box";
import NoResults from "@/assets/images/NoResultsBook.svg";
import Container from "@/components/Container";
import { Link } from "expo-router";
const ListStudentsPage = () => {
  return (
    <Container className=" items-center justify-center gap-10" full paddingX>
      <NoResults style={{ height: 100, width: 50 }} />

      <Box className=" gap-2  items-center">
        <Text bold> No child added</Text>
        <Text className=" text-center">
          You have not added any student/child yet. Start by adding a child
        </Text>
      </Box>
      <Link href={"/stacks/students/add"} asChild>
        <Button size="lg" className=" rounded-lg w-full">
          <ButtonText>Add a child</ButtonText>
        </Button>
      </Link>
    </Container>
  );
};

export default ListStudentsPage;
