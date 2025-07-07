import { FlatList, ScrollView } from "react-native";
import React, { FC, ReactNode, useState } from "react";
import { Box } from "@/components/ui/box";
import { Heading } from "@/components/ui/heading";
import { SafeAreaView } from "react-native-safe-area-context";
import Container from "@/components/Container";
import { useForm } from "react-hook-form";
import Input from "@/components/Input";
import { ArrowRight, CheckIcon, SearchIcon } from "lucide-react-native";
import { VStack } from "@/components/ui/vstack";
import { Pressable } from "@/components/ui/pressable";
import { HStack } from "@/components/ui/hstack";
import { Icon } from "@/components/ui/icon";
import { SvgProps } from "react-native-svg";
import countriesJson from "svg-country-flags/countries.json";
import { Image } from "@/components/ui/image";
import SvgCountries from "@/constants/flags";
import { Text } from "@/components/ui/text";
import { Divider } from "@/components/ui/divider";
import { Button, ButtonIcon, ButtonText } from "@/components/ui/button";
import countryCodes from "@/constants/country_codes";
import { Link } from "expo-router";

const countries = Object.keys(countriesJson);

const LocationPage = () => {
  const [location, setLocation] = useState<string>();
  const locationForm = useForm<{ locationSearch: string }>();
  const SelectedSVG = location ? SvgCountries[location]?.default : undefined;
  const locationSearchText = locationForm.watch("locationSearch");
  const filteredCountries = countries.filter(
    //@ts-ignore
    (item: keyof typeof countriesJson) => {
      if (!locationSearchText) {
        return true;
      }
      const countryName = countriesJson[item];
      return countryName.includes(locationSearchText);
    }
  );
  return (
    <Container className=" gap-4" full paddingX>
      <SafeAreaView>
        <VStack space="lg">
          <Box className="gap-2">
            <Heading size="2xl">Select Location</Heading>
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
          {location && (
            <Box className=" gap-6">
              <Text className=" font-light text-lg  uppercase">
                Current Location
              </Text>
              <HStack space="md" className=" items-center justify-center">
                {SelectedSVG && <SelectedSVG width={30} height={20} />}
                <Box>
                  <Text className=" capitalize" bold>
                    {
                      //@ts-ignore
                      countriesJson[location]
                    }
                  </Text>
                </Box>
              </HStack>
              <Link href={"/account-type"} asChild>
                <Button>
                  <ButtonText>Next</ButtonText>
                  <ButtonIcon as={ArrowRight} />
                </Button>
              </Link>
              <Divider />
            </Box>
          )}
          <FlatList
            data={filteredCountries}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => {
              const SVG = SvgCountries[item]?.default;
              if (!SVG) {
                return null;
              }
              return (
                <Pressable
                  key={item}
                  className={`p-4 border  ${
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
                      {SVG && <SVG width={30} height={20} />}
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
            }}
          />
        </VStack>
      </SafeAreaView>
    </Container>
  );
};

export default LocationPage;
