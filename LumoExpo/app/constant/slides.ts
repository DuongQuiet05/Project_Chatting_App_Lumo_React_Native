export type Slide = {
  id: string;
  title: string;
  description: string;
  color: string;
};

export const slides: Slide[] = [
  {
    id: "1",
    title: "Chat Effortlessly",
    description:
      "Send messages instantly with a smooth, distraction-free chatting experience.",
    color: "#1F1F1F",
  },
  {
    id: "2",
    title: "Share Moments Fast",
    description:
      "Send photos, videos, and memories in just a second — because every moment counts.",
    color: "#2e8a8a",
  },
  {
    id: "3",
    title: "Connect with the World",
    description:
      "Make friends everywhere, from your class to across the globe — stay close no matter the distance.",
    color: "#4db6b6",
  },
];
