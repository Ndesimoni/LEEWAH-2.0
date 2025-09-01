import { FlatList, ScrollView, TouchableOpacity } from "react-native";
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
import { useAppContext } from "@/context/AppContextProvider";

const countries = Object.keys({
  NG: "Nigeria",
  CM: "Cameroon",
  CF: "Central African Republic",
  TD: "Chad",
  CG: "Congo",
  GQ: "Equatorial Guinea",
  GA: "Gabon",
});

const LocationPage = () => {
  const { country, setCountry } = useAppContext();
  const locationForm = useForm<{ locationSearch: string }>();
  const SelectedSVG = country ? SvgCountries[country]?.default : undefined;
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
    <SafeAreaView className="flex-1 py-4">
      <Container className=" gap-4" full paddingX>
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
        {country && (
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
                    countriesJson[country]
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
          data={["CM", ...filteredCountries.filter((item) => item !== "CM")]}
          showsVerticalScrollIndicator={false}
          className="flex-1"
          renderItem={({ item }) => {
            const SVG = SvgCountries[item]?.default;
            if (!SVG) {
              return null;
            }
            return (
              <TouchableOpacity
                key={item}
                className={`p-4 border relative mb-2 ${
                  item == country
                    ? "border-primary-400 rounded-2xl"
                    : "border-transparent"
                }`}
                onPress={() => {
                  item == "CM" && setCountry(item);
                }}
              >
                <HStack space="md" className="items-center justify-between">
                  <HStack space="md" className=" items-center">
                    {SVG && <SVG width={30} height={20} />}
                    <Box className="flex-1">
                      <Text className=" capitalize">
                        {
                          //@ts-ignore
                          countriesJson[item]
                        }
                      </Text>
                    </Box>
                    {item !== "CM" && <Text>Coming soon</Text>}
                  </HStack>
                  {item === country && (
                    <Box>
                      <Icon className=" text-primary-400" as={CheckIcon} />
                    </Box>
                  )}
                </HStack>
                {item !== "CM" && (
                  <Box className="inset-0 bg-[#000000]/60 absolute rounded-2xl"></Box>
                )}
              </TouchableOpacity>
            );
          }}
        />
      </Container>
    </SafeAreaView>
  );
};

export default LocationPage;
