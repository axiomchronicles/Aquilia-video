import { z } from "zod";
export const COMP_NAME = "AquiliaDemo";

export const CompositionProps = z.object({
  title: z.string(),
});

export const defaultMyCompProps: z.infer<typeof CompositionProps> = {
  title: "Aquilia Framework Demo",
};

export const DURATION_IN_FRAMES = 5400; // 90 seconds at 60fps
export const VIDEO_WIDTH = 1920;
export const VIDEO_HEIGHT = 1080;
export const VIDEO_FPS = 60;

