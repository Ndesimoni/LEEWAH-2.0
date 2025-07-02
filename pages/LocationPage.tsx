import { View, Text, ScrollView } from "react-native";
import React, { FC, ReactNode, useState } from "react";
import { Box } from "@/components/ui/box";
import { Heading } from "@/components/ui/heading";
import { SafeAreaView } from "react-native-safe-area-context";
import Container from "@/components/Container";
import { useForm } from "react-hook-form";
import Input from "@/components/Input";
import { CheckIcon, SearchIcon } from "lucide-react-native";
import { VStack } from "@/components/ui/vstack";
import countriesJson from "@/country-flags/countries.json";
import { Pressable } from "@/components/ui/pressable";
import { HStack } from "@/components/ui/hstack";
import { Icon } from "@/components/ui/icon";
import { SvgProps } from "react-native-svg";
const countries = Object.keys(countriesJson);

const svgs: Record<string, FC<SvgProps>> = {};

countries.forEach((item) => {
  console.log(item.toLocaleLowerCase());
  //   svgs[item] = require(`/country-flags/svg/${item.toLowerCase()}.svg`);

  //   import(`@/country-flags/svg/${item.toLowerCase()}.svg`)
  //     .then((res) => {
  //       svgs[item] = res.default;
  //     })
  //     .catch((e) => {
  //       console.log(e);
  //     });
});

const LocationPage = () => {
  const [location, setLocation] = useState<string>();
  const locationForm = useForm<{ locationSearch: string }>();

  return (
    <Container className=" gap-4" full paddingX>
      <SafeAreaView>
        <VStack space="lg">
          <Box className="gap-2">
            <Heading>Select Location</Heading>
            <Text>Where are you currently based?</Text>
          </Box>
          <Input
            control={locationForm.control}
            name="locationSearch"
            errors={locationForm.formState.errors}
            type={{
              inputType: "text",
              rightIcon: SearchIcon,
              placeholder: "Search country",
            }}
            className=" rounded-2xl bg-typography-50"
          />
          <ScrollView>
            {countries.map((item) => {
              const SVG = svgs[item];
              return (
                <Pressable
                  key={item}
                  className={`p-2 border  ${
                    item == location
                      ? "border-primary-400 rounded-2xl"
                      : "border-transparent"
                  }`}
                  onPress={() => {
                    setLocation(item);
                  }}
                >
                  <HStack space="md" className="items-center justify-between">
                    <HStack space="md" className=" items-center">
                      {SVG && <SVG width={32} height={32} />}
                      <Box>
                        <Text className=" capitalize">
                          {
                            //@ts-ignore
                            countriesJson[item]
                          }
                        </Text>
                      </Box>
                    </HStack>
                    {item === location && (
                      <Box>
                        <Icon className=" text-primary-400" as={CheckIcon} />
                      </Box>
                    )}
                  </HStack>
                </Pressable>
              );
            })}
          </ScrollView>
        </VStack>
      </SafeAreaView>
    </Container>
  );
};

export default LocationPage;
