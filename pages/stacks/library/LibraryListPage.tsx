import { View, Text, FlatList } from "react-native";
import React, { useState } from "react";
import Container from "@/components/Container";
import GroupToggleButtons from "@/components/GroupToggleButtons";
import LibraryCard, { LibraryCardPropsT } from "@/components/LibraryCard";
import { Box } from "@/components/ui/box";
import { pastQuestions } from "../past-questions/PastQuestionsList";
import SavedPaperCard from "@/components/SavedPaperCard";
import { lessonT } from "@/types";
import { Stack } from "expo-router";

const tabs = ["Continue learing", "Saved papers"] as const;

export const lessons: lessonT[] = [
  {
    id: "011",
    topic: "Force and motion",
    subject: "Physics",
    rating: 5,
    parts: [
      {
        title: "What is force and motion",
        video: "",
        description:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Commodo euismod consequat amet quam ut in non purus ridiculus. Donec amet, metus risus id. Augue senectus at purus in dui tincidunt mus.",
      },
      {
        title: "Force and initia",
        blocks: [
          {
            heading: "What is initia",
            paragraphs: [
              "Proident ea consequat incididunt mollit anim fugiat velit Lorem. Sunt incididunt exercitation sunt duis culpa nostrud duis tempor consectetur proident qui velit. Enim qui pariatur nostrud dolor nostrud ullamco ipsum. Commodo cupidatat ad pariatur dolore est commodo elit veniam cupidatat. Consequat Lorem elit consequat ea reprehenderit irure magna occaecat enim cupidatat incididunt nostrud. Lorem quis aliqua dolore ad occaecat dolor laboris enim labore cupidatat ipsum ullamco. Commodo enim aliquip aute aliqua mollit velit tempor ea.",
              "Proident ea consequat incididunt mollit anim fugiat velit Lorem. Sunt incididunt exercitation sunt duis culpa nostrud duis tempor consectetur proident qui velit. Enim qui pariatur nostrud dolor nostrud ullamco ipsum. Commodo cupidatat ad pariatur dolore est commodo elit veniam cupidatat. Consequat Lorem elit consequat ea reprehenderit irure magna occaecat enim cupidatat incididunt nostrud. Lorem quis aliqua dolore ad occaecat dolor laboris enim labore cupidatat ipsum ullamco. Commodo enim aliquip aute aliqua mollit velit tempor ea.",
              "Proident ea consequat incididunt mollit anim fugiat velit Lorem. Sunt incididunt exercitation sunt duis culpa nostrud duis tempor consectetur proident qui velit. Enim qui pariatur nostrud dolor nostrud ullamco ipsum. Commodo cupidatat ad pariatur dolore est commodo elit veniam cupidatat. Consequat Lorem elit consequat ea reprehenderit irure magna occaecat enim cupidatat incididunt nostrud. Lorem quis aliqua dolore ad occaecat dolor laboris enim labore cupidatat ipsum ullamco. Commodo enim aliquip aute aliqua mollit velit tempor ea.",
            ],
          },
          {
            heading: "Initia vs force",
            paragraphs: [
              "Proident ea consequat incididunt mollit anim fugiat velit Lorem. Sunt incididunt exercitation sunt duis culpa nostrud duis tempor consectetur proident qui velit. Enim qui pariatur nostrud dolor nostrud ullamco ipsum. Commodo cupidatat ad pariatur dolore est commodo elit veniam cupidatat. Consequat Lorem elit consequat ea reprehenderit irure magna occaecat enim cupidatat incididunt nostrud. Lorem quis aliqua dolore ad occaecat dolor laboris enim labore cupidatat ipsum ullamco. Commodo enim aliquip aute aliqua mollit velit tempor ea.",
              "Proident ea consequat incididunt mollit anim fugiat velit Lorem. Sunt incididunt exercitation sunt duis culpa nostrud duis tempor consectetur proident qui velit. Enim qui pariatur nostrud dolor nostrud ullamco ipsum. Commodo cupidatat ad pariatur dolore est commodo elit veniam cupidatat. Consequat Lorem elit consequat ea reprehenderit irure magna occaecat enim cupidatat incididunt nostrud. Lorem quis aliqua dolore ad occaecat dolor laboris enim labore cupidatat ipsum ullamco. Commodo enim aliquip aute aliqua mollit velit tempor ea.",
              "Proident ea consequat incididunt mollit anim fugiat velit Lorem. Sunt incididunt exercitation sunt duis culpa nostrud duis tempor consectetur proident qui velit. Enim qui pariatur nostrud dolor nostrud ullamco ipsum. Commodo cupidatat ad pariatur dolore est commodo elit veniam cupidatat. Consequat Lorem elit consequat ea reprehenderit irure magna occaecat enim cupidatat incididunt nostrud. Lorem quis aliqua dolore ad occaecat dolor laboris enim labore cupidatat ipsum ullamco. Commodo enim aliquip aute aliqua mollit velit tempor ea.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "013",
    topic: "Algebra",
    subject: "Mathematics",
    rating: 5,
    parts: [
      {
        title: "Summation",
        video: "",
        description:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Commodo euismod consequat amet quam ut in non purus ridiculus. Donec amet, metus risus id. Augue senectus at purus in dui tincidunt mus.",
      },
      {
        title: "Division",
        blocks: [
          {
            heading: "Logic",
            paragraphs: [
              "Proident ea consequat incididunt mollit anim fugiat velit Lorem. Sunt incididunt exercitation sunt duis culpa nostrud duis tempor consectetur proident qui velit. Enim qui pariatur nostrud dolor nostrud ullamco ipsum. Commodo cupidatat ad pariatur dolore est commodo elit veniam cupidatat. Consequat Lorem elit consequat ea reprehenderit irure magna occaecat enim cupidatat incididunt nostrud. Lorem quis aliqua dolore ad occaecat dolor laboris enim labore cupidatat ipsum ullamco. Commodo enim aliquip aute aliqua mollit velit tempor ea.",
              "Proident ea consequat incididunt mollit anim fugiat velit Lorem. Sunt incididunt exercitation sunt duis culpa nostrud duis tempor consectetur proident qui velit. Enim qui pariatur nostrud dolor nostrud ullamco ipsum. Commodo cupidatat ad pariatur dolore est commodo elit veniam cupidatat. Consequat Lorem elit consequat ea reprehenderit irure magna occaecat enim cupidatat incididunt nostrud. Lorem quis aliqua dolore ad occaecat dolor laboris enim labore cupidatat ipsum ullamco. Commodo enim aliquip aute aliqua mollit velit tempor ea.",
              "Proident ea consequat incididunt mollit anim fugiat velit Lorem. Sunt incididunt exercitation sunt duis culpa nostrud duis tempor consectetur proident qui velit. Enim qui pariatur nostrud dolor nostrud ullamco ipsum. Commodo cupidatat ad pariatur dolore est commodo elit veniam cupidatat. Consequat Lorem elit consequat ea reprehenderit irure magna occaecat enim cupidatat incididunt nostrud. Lorem quis aliqua dolore ad occaecat dolor laboris enim labore cupidatat ipsum ullamco. Commodo enim aliquip aute aliqua mollit velit tempor ea.",
            ],
          },
          {
            heading: "Example",
            paragraphs: [
              "Proident ea consequat incididunt mollit anim fugiat velit Lorem. Sunt incididunt exercitation sunt duis culpa nostrud duis tempor consectetur proident qui velit. Enim qui pariatur nostrud dolor nostrud ullamco ipsum. Commodo cupidatat ad pariatur dolore est commodo elit veniam cupidatat. Consequat Lorem elit consequat ea reprehenderit irure magna occaecat enim cupidatat incididunt nostrud. Lorem quis aliqua dolore ad occaecat dolor laboris enim labore cupidatat ipsum ullamco. Commodo enim aliquip aute aliqua mollit velit tempor ea.",
              "Proident ea consequat incididunt mollit anim fugiat velit Lorem. Sunt incididunt exercitation sunt duis culpa nostrud duis tempor consectetur proident qui velit. Enim qui pariatur nostrud dolor nostrud ullamco ipsum. Commodo cupidatat ad pariatur dolore est commodo elit veniam cupidatat. Consequat Lorem elit consequat ea reprehenderit irure magna occaecat enim cupidatat incididunt nostrud. Lorem quis aliqua dolore ad occaecat dolor laboris enim labore cupidatat ipsum ullamco. Commodo enim aliquip aute aliqua mollit velit tempor ea.",
              "Proident ea consequat incididunt mollit anim fugiat velit Lorem. Sunt incididunt exercitation sunt duis culpa nostrud duis tempor consectetur proident qui velit. Enim qui pariatur nostrud dolor nostrud ullamco ipsum. Commodo cupidatat ad pariatur dolore est commodo elit veniam cupidatat. Consequat Lorem elit consequat ea reprehenderit irure magna occaecat enim cupidatat incididunt nostrud. Lorem quis aliqua dolore ad occaecat dolor laboris enim labore cupidatat ipsum ullamco. Commodo enim aliquip aute aliqua mollit velit tempor ea.",
            ],
          },
        ],
      },
    ],
  },
];

export const libraries: LibraryCardPropsT[] = lessons.map((item) => ({
  ...item,
  lastLearnigProgress: 40,
  type: "lesson",
}));

const LibraryListPage = () => {
  const [selectedTab, setSelectedTab] =
    useState<(typeof tabs)[number]>("Continue learing");
  return (
    <Container className=" gap-4" full paddingX paddingY>
      <GroupToggleButtons
        options={tabs}
        selected={selectedTab}
        updateFunc={(value) => {
          setSelectedTab(value);
        }}
      />
      {selectedTab === "Continue learing" ? (
        <FlatList
          className="py-2"
          data={libraries}
          renderItem={({ item }) => <LibraryCard key={item.id} {...item} />}
          ItemSeparatorComponent={() => <Box className=" p-2"></Box>}
        />
      ) : (
        <FlatList
          className="py-2"
          data={pastQuestions}
          renderItem={({ item }) => (
            <SavedPaperCard
              key={item.id}
              {...item}
              purchasedDate="12/01/2025"
            />
          )}
          ItemSeparatorComponent={() => <Box className=" p-2"></Box>}
        />
      )}
      <Stack.Screen options={{ title: "Library" }} />
    </Container>
  );
};

export default LibraryListPage;
