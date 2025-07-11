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
import { fakeRequest } from "@/utils";
import ToastContextProvider, {
  useToastContext,
} from "@/components/context/ToastContextProvider";
import { ButtonWithSubmit } from "@/components/hoc/ButtonWithSubmit";

const DocumentVerificationPage = () => {
  const [capturedImage, setCapturedImage] = useState<CameraCapturedPicture>();
  const [permissions, requestPermission] = useCameraPermissions();
  const [isSubmitting, setisSubmitting] = useState(false);
  const cameraRef = useRef<CameraView>(null);
  const toast = useToastContext();

  async function getImage() {
    if (cameraRef.current) {
      const res = await cameraRef.current.takePictureAsync();
      setCapturedImage(res);
    }
  }

  function retakeImage() {
    setCapturedImage(undefined);
  }

  async function submit() {
    setisSubmitting(true);
    console.log(capturedImage);
    await fakeRequest();
    setisSubmitting(false);
    toast.show({ message: "Successfully Verified", success: true });
    router.dismissAll();
    router.replace("/tabs");
  }

  return (
    <>
      <Container
        className={`gap-6 ${!capturedImage && "bg-primary-900"}`}
        full
        paddingX
      >
        {capturedImage ? (
          <Box className=" gap-4">
            <Box className=" w-full aspect-video">
              <Image
                source={{ uri: capturedImage.uri }}
                className="object-contain w-full h-full rounded-xl"
                alt={"document"}
                resizeMode="contain"
              />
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
            <View className="flex-1 ">
              {!permissions?.granted ? (
                <Center className=" flex-1 p-6">
                  <Text>
                    Please grantm this app permission to access your camera
                  </Text>
                  <Button>
                    <ButtonText onPress={requestPermission}>Grant</ButtonText>
                  </Button>
                </Center>
              ) : (
                <>
                  <PositionBraces className=" aspect-video">
                    <CameraView
                      style={{
                        width: "100%",
                        height: "100%",
                      }}
                      facing="back"
                      ref={cameraRef}
                    ></CameraView>
                  </PositionBraces>
                  <VStack className=" justify-around flex-1 items-center  ">
                    <Box className="gap-4 ">
                      <Text className="text-typography-50 text-center" bold>
                        Center Properly
                      </Text>
                      <Text className="text-typography-50 text-center">
                        Place ID on a plain surface
                      </Text>
                    </Box>
                    <Center>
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
          </>
        )}
      </Container>

      <Stack.Screen
        options={{
          title: capturedImage ? "ID Verification" : "Capture ID",
          headerLeft: () => (
            <Pressable
              onPress={() => {
                capturedImage ? retakeImage() : router.back();
              }}
            >
              <Icon as={!capturedImage ? X : ChevronLeft} />
            </Pressable>
          ),
        }}
      />
    </>
  );
};

export default DocumentVerificationPage;
