import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function RegisterScreen() {
  const router = useRouter();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    phone: "",
  });

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleRegister = () => {
    console.log("Register data:", form);
    // TODO: call API đăng ký
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ flexGrow: 1, justifyContent: "center" }}
      >
        {/* Logo và tiêu đề */}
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
            placeholder="Họ (Last name)"
            placeholderTextColor="#9BA3B4"
            value={form.lastName}
            onChangeText={(v) => handleChange("lastName", v)}
          />
          <TextInput
            style={styles.input}
            placeholder="Tên (First name)"
            placeholderTextColor="#9BA3B4"
            value={form.firstName}
            onChangeText={(v) => handleChange("firstName", v)}
          />
          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor="#9BA3B4"
            keyboardType="email-address"
            value={form.email}
            onChangeText={(v) => handleChange("email", v)}
          />
          <TextInput
            style={styles.input}
            placeholder="Mật khẩu"
            placeholderTextColor="#9BA3B4"
            secureTextEntry
            value={form.password}
            onChangeText={(v) => handleChange("password", v)}
          />
          <TextInput
            style={styles.input}
            placeholder="Số điện thoại"
            placeholderTextColor="#9BA3B4"
            keyboardType="phone-pad"
            value={form.phone}
            onChangeText={(v) => handleChange("phone", v)}
          />

          <TouchableOpacity
            style={styles.registerButton}
            onPress={handleRegister}
          >
            <Text style={styles.registerButtonText}>Đăng ký</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => router.push("/login")}>
            <Text style={styles.haveAccountText}>
              Đã có tài khoản?{" "}
              <Text style={{ color: BLUE, fontWeight: "600" }}>Đăng nhập</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const BG_DARK = "#050816";
const BLUE = "#57B8FF";
const PURPLE = "#B095FF";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_DARK,
    paddingHorizontal: 24,
    paddingTop: 64,
    paddingBottom: 32,
  },
  logoWrapper: {
    alignItems: "center",
    marginBottom: 32,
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
    marginTop: 8,
  },
  slogan: {
    fontSize: 13,
    color: "#9BA3B4",
    marginTop: 4,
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
  registerButton: {
    height: 48,
    borderRadius: 999,
    backgroundColor: BLUE,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 12,
  },
  registerButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  haveAccountText: {
    marginTop: 16,
    color: "#E5E7EB",
    textAlign: "center",
    fontSize: 14,
  },
});
