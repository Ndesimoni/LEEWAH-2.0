import { FlatList, TouchableOpacity, View } from "react-native";
import React from "react";
import { Button, ButtonIcon, ButtonText } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { Box } from "@/components/ui/box";
import NoResults from "@/assets/images/NoResultsBook.svg";
import Container from "@/components/Container";
import { Link, router } from "expo-router";
import { Heading } from "@/components/ui/heading";
import { PlusCircle } from "lucide-react-native";
import ProfileCard from "@/components/ProfileCard";
const ListStudentsPage = () => {
  const childrenList = [1];
  return (
    <Container
      className={
        childrenList.length ? ` gap-4` : `items-center justify-center gap-10`
      }
      full
      paddingX
      paddingY
    >
      {!childrenList.length ? (
        <>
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
        </>
      ) : (
        <>
          <Heading className=" text-typography-700">
            All children added ({childrenList.length})
          </Heading>
          <Link href={"/stacks/students/add"} asChild>
            <Button size="xl" variant="outline" className=" justify-start">
              <ButtonIcon as={PlusCircle} />
              <ButtonText>Add another child</ButtonText>
            </Button>
          </Link>
          <FlatList
            data={childrenList}
            renderItem={() => {
              return (
                <TouchableOpacity
                  onPress={() => {
                    router.push("/stacks/account/edit-profile");
                  }}
                >
                  <ProfileCard
                    className=" bg-primary-100"
                    textClassName="text-typography-700"
                  />
                </TouchableOpacity>
              );
            }}
          />
        </>
      )}
    </Container>
  );
};

export default ListStudentsPage;
