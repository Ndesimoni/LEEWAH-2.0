import { FlatList, TouchableOpacity, View } from "react-native";
import React from "react";
import { Button, ButtonIcon, ButtonText } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { Box } from "@/components/ui/box";
import NoResults from "@/assets/images/NoResultsBook.svg";
import Container from "@/components/Container";
import { Link, router, Stack } from "expo-router";
import { Heading } from "@/components/ui/heading";
import { PlusCircle } from "lucide-react-native";
import ProfileCard from "@/components/ProfileCard";
import { Center } from "@/components/ui/center";
import { HStack } from "@/components/ui/hstack";
import { mockUsers } from "@/constants/mockedData";
import { userSchema } from "@/schemas";
const ListStudentsPage = () => {
  const [userInfo, ...childrenList] = mockUsers;
  console.log(childrenList);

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
          <Center>
            <NoResults style={{ height: 100, width: 50 }} />
          </Center>

          <Box className=" gap-2  items-center">
            <Text bold> No child added</Text>
            <Text className=" text-center">
              You have not added any student/child yet. Start by adding a child
            </Text>
          </Box>
          <Link href={"/stacks/students/add/0"} asChild>
            <Button size="xl" className=" rounded-lg w-full mt-6">
              <ButtonText>Add a child</ButtonText>
            </Button>
          </Link>
        </>
      ) : (
        <>
          <Heading className=" text-typography-700">
            All children added ({childrenList.length})
          </Heading>
          <HStack>
            <Link href={"/stacks/students/add/0"} asChild>
              <Button size="md" variant="outline" className=" justify-start">
                <ButtonIcon as={PlusCircle} />
                <ButtonText>Add another child</ButtonText>
              </Button>
            </Link>
          </HStack>
          <FlatList
            data={childrenList}
            renderItem={({ item }) => {
              return (
                <TouchableOpacity
                  onPress={() => {
                    router.push({
                      pathname: "/stacks/account/edit-profile",
                      params: { studentId: item.id },
                    });
                  }}
                >
                  <ProfileCard
                    className=" bg-primary-100"
                    textClassName="text-typography-700"
                    user={userSchema.parse(item)}
                  />
                </TouchableOpacity>
              );
            }}
          />
        </>
      )}
      <Stack.Screen options={{ title: "Students" }}></Stack.Screen>
    </Container>
  );
};

export default ListStudentsPage;
