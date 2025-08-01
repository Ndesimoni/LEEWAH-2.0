import { useEvent } from "expo";
import { useVideoPlayer, VideoView } from "expo-video";
import { StyleSheet, View, Button } from "react-native";
import { Pressable } from "./ui/pressable";
import { useEffect, useRef } from "react";

export default function VideoScreen({
  videoSource,
  progress,
  setProgress,
}: {
  videoSource: string;
  progress?: number;
  setProgress?: (progress: number) => void;
}) {
  const videoSource1 =
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4";
  const player = useVideoPlayer(videoSource1, (player) => {
    // player.play();
  });
  const loaded = useRef(false);

  const { isPlaying } = useEvent(player, "playingChange", {
    isPlaying: player.playing,
  });

  // useEffect(() => {
  //   !isPlaying &&
  //     loaded.current &&
  //     setProgress(Math.floor((player.currentTime / player.duration) * 100));
  //   if (!loaded.current) {
  //     player.seekBy(Math.floor((player.duration * progress) / 100));
  //     loaded.current = true;
  //   }
  // }, [isPlaying]);

  return (
    <View className="w-full aspect-video rounded-2xl overflow-hidden my-4">
      <VideoView
        style={{ width: "100%", height: "100%" }}
        player={player}
        allowsFullscreen
      />
      {!isPlaying && (
        <Pressable
          onPress={() => {
            if (isPlaying) {
              player.pause();
            } else {
              player.play();
            }
          }}
          className=" w-full h-full bg-typography-950/70 z-10 absolute"
        ></Pressable>
      )}
    </View>
  );
}
