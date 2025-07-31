import {
  Accordion,
  AccordionItem,
  AccordionHeader,
  AccordionTrigger,
  AccordionTitleText,
  AccordionIcon,
  AccordionContent,
  AccordionContentText,
} from "@/components/ui/accordion";
import {
  ChevronDownIcon,
  ChevronUpIcon,
  MinusIcon,
  PlusIcon,
} from "lucide-react-native";

import { View, Text, FlatList, ScrollView } from "react-native";
import React, { useState } from "react";
import Container from "@/components/Container";
import { Heading } from "@/components/ui/heading";
import { Link, Stack } from "expo-router";
import { Button, ButtonText } from "@/components/ui/button";
import { Box } from "@/components/ui/box";
const faqsCategories = ["General", "Payment plan", "Support"] as const;
type faqsCategoryT = (typeof faqsCategories)[number];
const faqs: {
  question: string;
  answer: string;
  category: faqsCategoryT;
}[] = [
  {
    question: "What if my school is not a partner on LEEWAH?",
    answer:
      "Eu veniam irure do incididunt voluptate esse eiusmod magna sunt pariatur consectetur esse nulla. Est magna amet minim dolor aliquip aliqua est consequat culpa minim culpa. Sit aliqua quis Lorem eiusmod culpa. Enim ipsum adipisicing proident labore.",
    category: "General",
  },
  {
    question: "What if my school is not a partner on LEEWAH?",
    answer:
      "Eu veniam irure do incididunt voluptate esse eiusmod magna sunt pariatur consectetur esse nulla. Est magna amet minim dolor aliquip aliqua est consequat culpa minim culpa. Sit aliqua quis Lorem eiusmod culpa. Enim ipsum adipisicing proident labore.",
    category: "General",
  },
  {
    question: "What if my school is not a partner on LEEWAH?",
    answer:
      "Eu veniam irure do incididunt voluptate esse eiusmod magna sunt pariatur consectetur esse nulla. Est magna amet minim dolor aliquip aliqua est consequat culpa minim culpa. Sit aliqua quis Lorem eiusmod culpa. Enim ipsum adipisicing proident labore.",
    category: "Payment plan",
  },
];
const FAQsPage = () => {
  const accRef = React.useRef(null);
  const [selectedCategory, setSelectedCategory] =
    useState<faqsCategoryT>("General");
  return (
    <>
      <Container className=" gap-4" full paddingY>
        <Container className=" gap-4" paddingX>
          <Heading size="sm">Frequently Asked Questions</Heading>
          <Text>
            The most commonly asked questions about LEEWAH. Can’t find what you
            are looking for?{" "}
            <Link className="text-primary-500" href={"/stacks/support/chat"}>
              Chat with our team
            </Link>
          </Text>
        </Container>
        <Box>
          <FlatList
            data={faqsCategories}
            renderItem={({ item }) => (
              <Button
                className={`${
                  item === selectedCategory
                    ? "border-primary-500"
                    : "border-typography-200"
                }`}
                variant="outline"
              >
                <ButtonText
                  className={`${
                    item === selectedCategory
                      ? "text-primary-500 font-bold"
                      : "text-typography-200"
                  }`}
                  onPress={() => {
                    setSelectedCategory(item);
                  }}
                >
                  {item}
                </ButtonText>
              </Button>
            )}
            horizontal
            showsHorizontalScrollIndicator={false}
            ItemSeparatorComponent={() => <Box className=" w-4"></Box>}
            ListHeaderComponent={() => <Box className=" w-5"></Box>}
            ListFooterComponent={() => <Box className=" w-5"></Box>}
          />
        </Box>
        <Container className=" gap-4" full paddingX>
          <ScrollView className="">
            <Accordion
              size={"lg"}
              variant={"unfilled"}
              type={"single"}
              isDisabled={false}
            >
              <AccordionItem value="a">
                <AccordionHeader>
                  <AccordionTrigger>
                    {(states: any) => (
                      <>
                        <AccordionTitleText>
                          How do I place an order?
                        </AccordionTitleText>
                        {states.isExpanded ? (
                          <AccordionIcon as={ChevronUpIcon} />
                        ) : (
                          <AccordionIcon as={ChevronDownIcon} />
                        )}
                      </>
                    )}
                  </AccordionTrigger>
                </AccordionHeader>
                <AccordionContent ref={accRef}>
                  <AccordionContentText>
                    Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                    Id, sed laudantium eligendi maxime rerum, saepe vitae unde
                    voluptas hic, culpa ex dolorem omnis incidunt quisquam? Ex
                    fuga debitis recusandae incidunt.
                  </AccordionContentText>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="b">
                <AccordionHeader>
                  <AccordionTrigger>
                    {({ isExpanded }: { isExpanded: boolean }) => {
                      return (
                        <>
                          <AccordionTitleText>
                            What payment methods do you accept?
                          </AccordionTitleText>
                          {isExpanded ? (
                            <AccordionIcon as={ChevronUpIcon} />
                          ) : (
                            <AccordionIcon as={ChevronDownIcon} />
                          )}
                        </>
                      );
                    }}
                  </AccordionTrigger>
                </AccordionHeader>
                <AccordionContent>
                  <AccordionContentText>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Perferendis maxime modi quaerat temporibus quos, omnis, vel
                    ullam debitis labore error fugit, blanditiis dolore illum
                    consequuntur laboriosam. Voluptates est obcaecati nemo!
                  </AccordionContentText>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="c">
                <AccordionHeader>
                  <AccordionTrigger>
                    {({ isExpanded }: { isExpanded: boolean }) => {
                      return (
                        <>
                          <AccordionTitleText>
                            What payment methods do you accept?
                          </AccordionTitleText>
                          {isExpanded ? (
                            <AccordionIcon as={ChevronUpIcon} />
                          ) : (
                            <AccordionIcon as={ChevronDownIcon} />
                          )}
                        </>
                      );
                    }}
                  </AccordionTrigger>
                </AccordionHeader>
                <AccordionContent>
                  <AccordionContentText>
                    We accept all major credit cards, including Visa,
                    Mastercard, and American Express. We also support payments
                    through PayPal.
                  </AccordionContentText>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="d">
                <AccordionHeader>
                  <AccordionTrigger>
                    {({ isExpanded }: { isExpanded: boolean }) => {
                      return (
                        <>
                          <AccordionTitleText>
                            Can I cancel my subscription at any time?
                          </AccordionTitleText>
                          {isExpanded ? (
                            <AccordionIcon as={ChevronUpIcon} />
                          ) : (
                            <AccordionIcon as={ChevronDownIcon} />
                          )}
                        </>
                      );
                    }}
                  </AccordionTrigger>
                </AccordionHeader>
                <AccordionContent>
                  <AccordionContentText>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Et
                    dolorem eos ex officia ratione omnis similique delectus
                    aliquam culpa. Minus quis numquam laboriosam non natus,
                    distinctio facilis aspernatur beatae earum.
                  </AccordionContentText>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </ScrollView>
        </Container>
      </Container>
      <Stack.Screen options={{ title: "FAQ" }} />
    </>
  );
};
export default FAQsPage;
