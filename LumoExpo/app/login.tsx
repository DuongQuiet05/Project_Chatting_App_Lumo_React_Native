import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function LoginScreen() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    // TODO: call API login
    console.log("Login with:", { identifier, password });
  };

  const handleCreateAccount = () => {
    // TODO: điều hướng sang màn đăng ký, ví dụ:
    // router.push("/register");
    console.log("Go to register");
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      {/* Logo + tên app */}
      <View style={styles.logoWrapper}>
        <View style={styles.logoCircle}>
          <Text style={styles.logoLetter}>L</Text>
        </View>
        <Text style={styles.appName}>Lumo</Text>
        <Text style={styles.slogan}>Light up every connection.</Text>
      </View>

      {/* Form */}
      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Số di động hoặc email"
          placeholderTextColor="#9BA3B4"
          value={identifier}
          onChangeText={setIdentifier}
        />
        <TextInput
          style={styles.input}
          placeholder="Mật khẩu"
          placeholderTextColor="#9BA3B4"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
          <Text style={styles.loginButtonText}>Đăng nhập</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Text style={styles.forgotText}>Quên mật khẩu?</Text>
        </TouchableOpacity>
      </View>

      {/* Khu vực dưới cùng */}
      <View style={styles.bottomArea}>
        <TouchableOpacity
          style={styles.createButton}
          onPress={handleCreateAccount}
        >
          <Text style={styles.createButtonText}>Tạo tài khoản mới</Text>
        </TouchableOpacity>

        <Text style={styles.footerBrand}>© Lumo</Text>
      </View>
    </KeyboardAvoidingView>
  );
}

const BG_DARK = "#050816"; // nền tối kiểu Messenger
const BLUE = "#57B8FF"; // xanh lam nhạt (brand)
const PURPLE = "#B095FF"; // tím nhạt (accent)

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_DARK,
    paddingHorizontal: 24,
    paddingTop: 64,
    paddingBottom: 32,
    justifyContent: "space-between",
  },
  logoWrapper: {
    alignItems: "center",
    gap: 8,
  },
  logoCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: BLUE,
    borderWidth: 3,
    borderColor: PURPLE,
  },
  logoLetter: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  appName: {
    fontSize: 26,
    fontWeight: "700",
    color: "#FFFFFF",
    // sau này ông load font Poppins/Nunito thì chỉ cần set fontFamily ở đây
  },
  slogan: {
    fontSize: 13,
    color: "#9BA3B4",
    marginTop: 2,
  },
  form: {
    gap: 12,
  },
  input: {
    height: 48,
    borderRadius: 12,
    paddingHorizontal: 16,
    backgroundColor: "#111827",
    borderWidth: 1,
    borderColor: "#1F2937",
    color: "#FFFFFF",
    fontSize: 15,
  },
  loginButton: {
    height: 48,
    borderRadius: 999,
    backgroundColor: BLUE,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 8,
  },
  loginButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  forgotText: {
    marginTop: 8,
    alignSelf: "center",
    color: "#E5E7EB",
    fontSize: 14,
  },
  bottomArea: {
    alignItems: "center",
    gap: 12,
  },
  createButton: {
    height: 46,
    borderRadius: 999,
    borderWidth: 1.5,
    borderColor: BLUE,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 32,
  },
  createButtonText: {
    color: BLUE,
    fontSize: 15,
    fontWeight: "600",
  },
  footerBrand: {
    color: "#6B7280",
    fontSize: 12,
    marginTop: 4,
  },
});
