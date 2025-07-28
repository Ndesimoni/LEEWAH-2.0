import { View } from "react-native";
import React from "react";
import { Box } from "./ui/box";
import { Text } from "./ui/text";
import { HStack } from "./ui/hstack";
import { Pressable } from "./ui/pressable";
import LinkedIn from "@/assets/images/linkedin.svg";
import Instagram from "@/assets/images/instagram.svg";
import Facebook from "@/assets/images/Facebook.svg";
import Whatsapp from "@/assets/images/whatsapp.svg";
import Gmail from "@/assets/images/gmail.svg";

const SocialMediaLinks = () => {
  return (
    <Box className=" gap-2">
      <Text>Contact us on our social media outlets</Text>
      <HStack space="xl" className=" items-center ">
        <Pressable>
          <LinkedIn />
        </Pressable>
        <Pressable>
          <Instagram />
        </Pressable>
        <Pressable>
          <Facebook />
        </Pressable>
        <Pressable>
          <Whatsapp />
        </Pressable>
        <Pressable>
          <Gmail />
        </Pressable>
      </HStack>
    </Box>
  );
};

export default SocialMediaLinks;
