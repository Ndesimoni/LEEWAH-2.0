import { ScrollView, View } from "react-native";
import React, { useState } from "react";
import { Box } from "@/components/ui/box";
import { Redirect, useLocalSearchParams } from "expo-router";
import { lessons } from "./LibraryListPage";
import { Text } from "@/components/ui/text";
import Container from "@/components/Container";
import { Heading } from "@/components/ui/heading";
import VideoScreen from "@/components/VideoPlayer";
import { HStack } from "@/components/ui/hstack";
import { Icon } from "@/components/ui/icon";
import {
  BookOpen,
  CheckCircle,
  Clock5,
  Star,
  Video,
} from "lucide-react-native";
import { Button, ButtonText } from "@/components/ui/button";

const LessonPage = () => {
  const { id, part } = useLocalSearchParams<{ id: string; part?: string }>();
  const lesson = lessons.find((item) => item.id === id);
  const [currentLessonPartIndex, setCurrentLessonPartIndex] = useState(
    part ? parseInt(part) : 0
  );

  if (!lesson) {
    return <Redirect href={".."} />;
  }
  const lessonPart = lesson.parts[currentLessonPartIndex];
  return (
    <View className="flex-1">
      <Container className=" gap-4 bg-primary-800" paddingX paddingY>
        <Text size="sm" className=" text-typography-50">
          {lesson.subject} lesson
        </Text>
        <Heading size="md" className=" text-typography-50" bold>
          {lesson.topic}
        </Heading>
      </Container>
      <Container full paddingX>
        <ScrollView className=" flex-1 pb-20">
          {"video" in lessonPart ? (
            <Box className="py-4 gap-4">
              <VideoScreen videoSource={lessonPart.video} />
              <Heading size="sm">{lessonPart.title}</Heading>
              <HStack className=" items-center" space="xl">
                <HStack className=" items-center" space="sm">
                  <Icon className=" text-typography-500" as={Clock5} />
                  <Text size="sm" className=" text-typography-500">
                    3 hrs
                  </Text>
                </HStack>
                <HStack space="sm" className="items-center">
                  <Icon
                    className=" text-typography-500 fill-typography-500"
                    as={Star}
                  />
                  <Text className=" text-typography-500">{lesson.rating}</Text>
                </HStack>
              </HStack>
              <Heading>Description</Heading>
              <Text>{lessonPart.description}</Text>
            </Box>
          ) : (
            <>
              {lessonPart.blocks.map((item) => {
                return (
                  <Box key={item.heading} className=" gap-4 py-4">
                    <Heading size="md">{item.heading}</Heading>
                    {item.paragraphs.map((paragraph, index) => (
                      <Text key={`p-${index}`}>{paragraph}</Text>
                    ))}
                  </Box>
                );
              })}
            </>
          )}
          <Box className="py-4">
            {currentLessonPartIndex !== lesson.parts.length - 1 && (
              <Button
                variant="link"
                onPress={() => {
                  setCurrentLessonPartIndex(currentLessonPartIndex + 1);
                }}
              >
                <ButtonText>Next Lesson</ButtonText>
              </Button>
            )}
          </Box>

          {lesson.parts.map((item, index) => (
            <HStack
              key={index}
              className={`p-4 ${
                index === currentLessonPartIndex &&
                "bg-primary-0 border-l border-primary-500"
              } `}
              space="md"
            >
              {index < currentLessonPartIndex ? (
                <Icon
                  className=" w-4 h-4 fill-primary-500 text-typography-50"
                  as={CheckCircle}
                />
              ) : (
                <Box className=" w-4 h-4 border rounded-full border-primary-500"></Box>
              )}
              <Box className="flex-1 gap-2">
                <Heading size={index === currentLessonPartIndex ? "md" : "sm"}>
                  {item.title}
                </Heading>
                <Text bold={currentLessonPartIndex === index}>19 min</Text>
              </Box>
              <HStack space="sm" className=" items-center">
                {"video" in item ? (
                  <>
                    <Icon as={Video} />
                    <Text
                      className="text-typography-600"
                      bold={index === currentLessonPartIndex}
                    >
                      Video
                    </Text>
                  </>
                ) : (
                  <>
                    <Icon as={BookOpen} />
                    <Text
                      className="text-typography-600"
                      bold={index === currentLessonPartIndex}
                    >
                      Text
                    </Text>
                  </>
                )}
              </HStack>
            </HStack>
          ))}
        </ScrollView>
      </Container>
    </View>
  );
};

export default LessonPage;
