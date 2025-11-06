// utils/auth/TokenValidator.ts
import { useRouter } from "expo-router"; // Để điều hướng về login
import { getAccessToken } from "./authStorage"; // Hàm lấy token từ AsyncStorage

export function useTokenValidator() {
  const router = useRouter();

  const validateToken = async () => {
    const token = await getAccessToken();

    if (!token) {
      // Nếu không có token, điều hướng về login
      router.replace("/login");
      return false; // Trả về false nếu không có token
    }

    // Nếu có token, bạn có thể làm thêm bước kiểm tra hết hạn nếu muốn
    // (token hết hạn, bạn có thể lưu thời gian hết hạn của token khi tạo và kiểm tra tại đây)
    return true; // Trả về true nếu có token hợp lệ
  };

  return { validateToken };
}
