import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import { useEffect, useState } from "react";
import { GluestackUIProvider } from "@/components/ui/gluestack-ui-provider";

import { router, Slot, Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "../global.css";
import ToastContextProvider from "@/components/context/ToastContextProvider";
import DocumentVerificationProvider from "@/components/context/DocumentVerificationProvider";
import AppContextProvider from "@/context/AppContextProvider";
import {
  clearAsyncStore,
  deleteFromAsyncStore,
  getFromAsyncStore,
} from "@/utils/asyncStore";

export {
  // Catch any errors thrown by the Layout component.
  ErrorBoundary,
} from "expo-router";

// export const unstable_settings = {
//   // Ensure that reloading on `/modal` keeps a back button present.
//   initialRouteName: "gluestack",
// };

// Prevent the splash screen from auto-hiding before asset loading is complete.

const fonts = {
  regular: require("../assets/fonts/static/Raleway-Regular.ttf"),
  bold: require("../assets/fonts/static/Raleway-Bold.ttf"),
  light: require("../assets/fonts/static/Raleway-Light.ttf"),
  medium: require("../assets/fonts/static/Raleway-Medium.ttf"),
  semibold: require("../assets/fonts/static/Raleway-SemiBold.ttf"),
};

SplashScreen.preventAutoHideAsync();

// clearAsyncStore();

export default function RootLayout() {
  const [loaded, error] = useFonts(fonts);
  // Expo Router uses Error Boundaries to catch errors in the navigation tree.
  useEffect(() => {
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    if (loaded) {
      getFromAsyncStore("onboardedAt").then((res) => {
        res && router.replace("/signup");
        SplashScreen.hide();
      });
    }
  }, [loaded]);

  // useLayoutEffect(() => {
  //   setStyleLoaded(true);
  // }, [styleLoaded]);

  if (!loaded) {
    return null;
  }

  return <RootLayoutNav />;
}

function RootLayoutNav() {
  return (
    <GluestackUIProvider mode={"light"}>
      <AppContextProvider>
        <ToastContextProvider>
          <DocumentVerificationProvider>
            <Stack screenOptions={{ headerShown: false }}></Stack>
            <StatusBar style="light" />
          </DocumentVerificationProvider>
        </ToastContextProvider>
      </AppContextProvider>
    </GluestackUIProvider>
  );
}
