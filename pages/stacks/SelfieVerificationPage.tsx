import { TouchableOpacity, View } from "react-native";
import React, { useEffect, useRef, useState } from "react";
import { router, Stack } from "expo-router";
import { Button, ButtonIcon, ButtonText } from "@/components/ui/button";
import { ChevronLeft, X } from "lucide-react-native";
import CameraIcon from "@/assets/images/camera.svg";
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
import {
  CameraView,
  CameraType,
  useCameraPermissions,
  Camera,
  CameraCapturedPicture,
} from "expo-camera";
import { VStack } from "@/components/ui/vstack";
import { Center } from "@/components/ui/center";
import { Image } from "@/components/ui/image";
import { HStack } from "@/components/ui/hstack";
import PositionBraces from "@/components/PositionBraces";
import { ButtonWithSubmit } from "@/components/hoc/ButtonWithSubmit";
import { fakeRequest } from "@/utils";
import { useToast } from "@/components/ui/toast";
import { useToastContext } from "@/components/context/ToastContextProvider";
import { useAppContext } from "@/context/AppContextProvider";
import { userT, userVerifactionObjectT } from "@/types";

const SelfieVerificationPage = () => {
  const scannerTopPosition = useSharedValue(1);
  const scannerAreaHeight = useSharedValue(0);
  const [showCameraView, setShowCameraView] = useState(false);
  const [capturedImage, setCapturedImage] = useState<CameraCapturedPicture>();
  const [isSubmitting, setisSubmitting] = useState(false);
  const [permissions, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraView>(null);
  const toast = useToastContext();

  const { setUser, user } = useAppContext();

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

  async function getImage() {
    if (cameraRef.current) {
      const res = await cameraRef.current.takePictureAsync();
      setCapturedImage(res);
      setShowCameraView(false);
    }
  }

  function retakeImage() {
    setCapturedImage(undefined);
    setShowCameraView(true);
  }

  async function submit() {
    setisSubmitting(true);
    const data: userVerifactionObjectT = { type: "Selfie", status: "pending" };
    setUser({
      ...user!,
      verifications: [
        ...(user?.verifications ?? []).filter((item) => item.type !== "Selfie"),
        data,
      ],
    });
    setTimeout(() => {
      const data: userVerifactionObjectT = {
        type: "Selfie",
        status: "verified",
      };
      setUser({
        ...user!,
        verifications: [
          ...(user?.verifications ?? []).filter(
            (item) => item.type !== "Selfie"
          ),
          data,
        ],
      });
    }, 1000 * 60);
    await fakeRequest();
    setisSubmitting(false);
    toast.show({ message: "Successfully Verified", success: true });
    router.dismissAll();
    router.replace("/tabs");
  }

  return (
    <>
      {!showCameraView && (
        <Container className=" justify-between " full paddingX>
          {capturedImage ? (
            <Box className=" gap-4">
              <Box className=" w-full aspect-square rounded-full overflow-hidden">
                <LinearGradient
                  // Background Linear Gradient
                  colors={["#F9C58D", "#60EFFF"]}
                  style={{
                    width: "100%",
                    height: "100%",
                    position: "absolute",
                  }}
                  start={{ x: 0, y: 0.3 }}
                />
                <Box className=" p-1 rounded-full w-full h-full ">
                  <Image
                    source={{ uri: capturedImage.uri }}
                    className="w-full h-full rounded-full"
                    alt={"selfie"}
                  />
                </Box>
              </Box>
              <HStack space="md" className=" items-center">
                <Button
                  size="xl"
                  variant="outline"
                  className=" basis-1/2"
                  onPress={retakeImage}
                >
                  <ButtonText>Retake Selfie</ButtonText>
                </Button>
                <ButtonWithSubmit
                  isSubmitting={isSubmitting}
                  size="xl"
                  className="basis-1/2"
                  onPress={submit}
                >
                  <ButtonText>Submit</ButtonText>
                </ButtonWithSubmit>
              </HStack>
            </Box>
          ) : (
            <>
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
              >
                <PositionBraces className="aspect-square">
                  <FacePointsScan className="text-primary-300" />

                  <Animated.View
                    className=" h-1/4 w-full border-t-2 border-orange-700 absolute rounded-xl"
                    style={{ top: scannerTopPosition }}
                  >
                    <LinearGradient
                      // Background Linear Gradient
                      colors={[
                        "rgba(194, 65 ,12 , 0.4)",
                        "rgba(194, 65 ,12 , 0.1)",
                      ]}
                      style={{ width: "100%", height: "100%", borderRadius: 8 }}
                    />
                  </Animated.View>
                </PositionBraces>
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
            </>
          )}
        </Container>
      )}
      {showCameraView && (
        <View className="flex-1 bg-primary-900">
          {!permissions?.granted ? (
            <Center className=" flex-1 p-6">
              <Text>
                Please grant this app permission to access your camera
              </Text>
              <Button>
                <ButtonText onPress={requestPermission}>Grant</ButtonText>
              </Button>
            </Center>
          ) : (
            <>
              <CameraView
                style={{
                  flex: 1,
                }}
                facing="front"
                ref={cameraRef}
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
                      <TouchableOpacity
                        className="  bg-white"
                        onPress={getImage}
                      >
                        <Icon
                          className="w-12 h-12 fill-white text-primary-500"
                          as={CameraIcon}
                        />
                      </TouchableOpacity>
                    </Center>
                  </Box>
                </Center>
              </VStack>
            </>
          )}
        </View>
      )}

      <Stack.Screen
        options={{
          title: showCameraView ? "Focus your face" : "Selfie verification",
          headerLeft: () => (
            <Pressable
              onPress={() => {
                capturedImage
                  ? retakeImage()
                  : showCameraView
                  ? setShowCameraView(false)
                  : router.back();
              }}
            >
              <Icon as={showCameraView ? X : ChevronLeft} />
            </Pressable>
          ),
          headerBackground:
            capturedImage || !showCameraView
              ? undefined
              : () => <Box className=" bg-primary-900/90 w-full h-full"></Box>,
          headerTitleStyle:
            capturedImage || !showCameraView ? undefined : { color: "white" },
        }}
      />
    </>
  );
};

export default SelfieVerificationPage;
