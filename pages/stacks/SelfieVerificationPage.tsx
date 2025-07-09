import { TouchableOpacity, View } from "react-native";
import React, { useEffect, useRef, useState } from "react";
import { router, Stack } from "expo-router";
import { Button, ButtonIcon, ButtonText } from "@/components/ui/button";
import { Camera, ChevronLeft, X } from "lucide-react-native";
import { Pressable } from "@/components/ui/pressable";
import { Icon } from "@/components/ui/icon";
import Container from "@/components/Container";
import { Heading } from "@/components/ui/heading";
import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import FacePointsScan from "@/assets/images/facePointsScan.svg";
import { LinearGradient } from "expo-linear-gradient";
import Animated, {
  runOnUI,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";
import { CameraView, CameraType, useCameraPermissions } from "expo-camera";
import { VStack } from "@/components/ui/vstack";
import { Center } from "@/components/ui/center";

const SelfieVerificationPage = () => {
  const scannerTopPosition = useSharedValue(1);
  const scannerAreaHeight = useSharedValue(0);
  const [showCameraView, setShowCameraView] = useState(false);

  function setScannerAreaHeight(h: number) {
    "worklet";
    scannerAreaHeight.value = h;
  }

  function animateScanner() {
    "worklet";
    scannerTopPosition.value = withRepeat(
      withTiming(scannerAreaHeight.value - scannerAreaHeight.value / 4, {
        duration: 5000,
      }),
      -1,
      true
    );
  }
  useEffect(() => {
    setTimeout(() => {
      runOnUI(animateScanner)();
    }, 1000);
  }, []);
  return (
    <>
      {!showCameraView && (
        <Container className=" justify-between " full paddingX>
          <Box>
            <Heading>Let's verify your identity</Heading>
            <Text>
              We're required by law to verify your identity before we can
              provide our services
            </Text>
          </Box>
          <Box
            onLayout={(e) => {
              runOnUI(setScannerAreaHeight)(e.nativeEvent.layout.height);
            }}
            className=" flex justify-center items-center relative aspect-square w-full "
          >
            <FacePointsScan className="text-primary-300" />

            <Animated.View
              className=" h-1/4 w-full border-t-2 border-orange-700 absolute rounded-xl"
              style={{ top: scannerTopPosition }}
            >
              <LinearGradient
                // Background Linear Gradient
                colors={["rgba(194, 65 ,12 , 0.4)", "rgba(194, 65 ,12 , 0.1)"]}
                style={{ width: "100%", height: "100%", borderRadius: 8 }}
              />
            </Animated.View>

            <Box className="w-12 h-12 border-l border-t  rounded-t-xl border-typography-300 absolute left-0 top-0"></Box>
            <Box className="w-12 h-12 border-r border-t  rounded-t-xl border-typography-300 absolute right-0 top-0"></Box>
            <Box className="w-12 h-12 border-l border-b  rounded-b-xl border-typography-300 absolute left-0 bottom-0"></Box>
            <Box className="w-12 h-12 border-r border-b  rounded-b-xl border-typography-300 absolute right-0 bottom-0"></Box>
          </Box>
          <Box className=" gap-4 py-10">
            <Button
              className=" rounded-xl"
              size="xl"
              onPress={() => {
                setShowCameraView(true);
              }}
            >
              <ButtonText>Start</ButtonText>
            </Button>
            <Button
              className=" rounded-xl"
              size="xl"
              variant="link"
              onPress={() => {
                router.back();
              }}
            >
              <ButtonText>Maybe Later</ButtonText>
            </Button>
          </Box>
        </Container>
      )}
      {showCameraView && (
        <View className="flex-1 bg-primary-900">
          <CameraView
            style={{
              flex: 1,
            }}
            facing="front"
          ></CameraView>
          <VStack className=" h-full absolute justify-between items-center ">
            <Box className="flex gap-10 w-full justify-center items-center">
              <Text className=" bg-primary-900/80 p-4 text-typography-50 text-center">
                Please position your face within the frame and ensure good
                lighting
              </Text>
              <Box className=" h-[50vh] w-3/4 border-typography-50 border rounded-full"></Box>
            </Box>
            <Center className="flex-1">
              <LinearGradient
                // Background Linear Gradient
                colors={["rgba(5, 19, 36 , 0.6)", "rgba(5, 19, 36 , 1)"]}
                style={{
                  width: "100%",
                  height: "100%",
                  position: "absolute",
                }}
              />
              <Box className="aspect-square w-[100] p-2 bg-primary-500/60 rounded-full">
                <Center className="w-full h-full bg-white rounded-full">
                  <TouchableOpacity className="  bg-white">
                    <Icon
                      className="w-12 h-12 fill-white text-primary-500"
                      as={Camera}
                    />
                  </TouchableOpacity>
                </Center>
              </Box>
            </Center>
          </VStack>
        </View>
      )}

      <Stack.Screen
        options={{
          title: showCameraView ? "Focus your face" : "Selfie verification",
          headerLeft: () => (
            <Pressable
              onPress={() => {
                showCameraView ? setShowCameraView(false) : router.back();
              }}
            >
              <Icon as={showCameraView ? X : ChevronLeft} />
            </Pressable>
          ),
        }}
      />
    </>
  );
};

export default SelfieVerificationPage;
