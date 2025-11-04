export type Slide = {
  id: string;
  title: string;
  description: string;
  color: string;
};

export const slides: Slide[] = [
  {
    id: "1",
    title: "Gọi video ổn định",
    description:
      "Trò chuyện thật đã với hình ảnh sắc nét, tiếng chất, âm chuẩn dưới mọi điều kiện mạng.",
    color: "#57B8FF",
  },
  {
    id: "2",
    title: "Kết nối mọi lúc",
    description: "Nhắn tin, gọi điện, học nhóm… tất cả trong một nơi duy nhất.",
    color: "#B095FF",
  },
  {
    id: "3",
    title: "Light up every connection.",
    description:
      "Giữ liên lạc với bạn bè, đồng đội và giảng viên thật nhẹ nhàng.",
    color: "#57B8FF",
  },
];
