import { getPlatforms, isPlatform } from "@ionic/react";
import { Howl } from "howler";

const isCapacitor = isPlatform("capacitor");

const SOUNDS = {
  START: (isCapacitor ? "https://localhost" : "") + "/sounds/start.mp3",
  STOP: (isCapacitor ? "https://localhost" : "") + "/sounds/stop.mp3",
  READY: (isCapacitor ? "https://localhost" : "") + "/sounds/ready.mp3",
  MIDDLE: (isCapacitor ? "https://localhost" : "") + "/sounds/middle.mp3"
};

function getSound(sound) {
  return new Howl({
    src: [sound],
    html5: true,
    volume: 1,
    onerror: (id, error) => {
      console.error("Error loading sound:", error);
    }
  });
}

export function playReady() {
  const sound = getSound(SOUNDS.READY);
  sound.play();
}

export function playStart() {
  const sound = getSound(SOUNDS.START);
  sound.play();
}

export function playMiddle() {
  const sound = getSound(SOUNDS.MIDDLE);
  sound.play();
}

export function playStop() {
  const sound = getSound(SOUNDS.STOP);
  sound.play();
}
