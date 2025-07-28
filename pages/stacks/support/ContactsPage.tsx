import { View } from "react-native";
import React from "react";
import { Pressable } from "@/components/ui/pressable";
import { HStack } from "@/components/ui/hstack";
import Message from "@/assets/images/message.svg";
import { Text } from "@/components/ui/text";
import { Icon } from "@/components/ui/icon";
import { ChevronRight, Globe, Mail, MapPin, Phone } from "lucide-react-native";
import Container from "@/components/Container";
import SocialMediaLinks from "@/components/SocialMediaLinks";
import { Heading } from "@/components/ui/heading";
import { Box } from "@/components/ui/box";
import { Link } from "expo-router";

const ContactsPage = () => {
  return (
    <Container className=" gap-4" full paddingX paddingY>
      <Pressable className=" p-4 border border-typography-100 rounded-lg flex flex-row  justify-between items-center">
        <HStack space="md" className=" items-center">
          <Message />
          <Text>Chat with an agent</Text>
        </HStack>
        <Icon as={ChevronRight} />
      </Pressable>
      <Heading size="md" className=" uppercase text-typography-500">
        Get in touch
      </Heading>
      <Box className=" gap-2">
        <HStack space="md" className=" items-center">
          <Icon as={Phone} />
          <HStack space="xl" className=" items-center">
            <Text>Phone</Text>
            <Link className="text-primary-500" href={"/"}>
              +237 670707070
            </Link>
          </HStack>
        </HStack>
        <HStack space="md" className=" items-center">
          <Icon as={Mail} />
          <HStack space="xl" className=" items-center">
            <Text>Email</Text>
            <Link className="text-primary-500" href={"/"}>
              hello@leewah.com
            </Link>
          </HStack>
        </HStack>
        <HStack space="md" className=" items-center">
          <Icon as={Globe} />
          <HStack space="xl" className=" items-center">
            <Text>Website</Text>
            <Link className="text-primary-500" href={"/"}>
              leewah.com
            </Link>
          </HStack>
        </HStack>
        <HStack space="md" className=" items-center">
          <Icon as={MapPin} />
          <HStack space="xl" className=" items-center">
            <Text>Address</Text>
            <Link className="text-primary-500" href={"/"}>
              leewah road, Douala, CMR
            </Link>
          </HStack>
        </HStack>
      </Box>
      <Box className="py-10">
        <SocialMediaLinks />
      </Box>
    </Container>
  );
};

export default ContactsPage;
