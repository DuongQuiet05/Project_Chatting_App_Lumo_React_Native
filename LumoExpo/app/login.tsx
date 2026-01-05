// app/(auth)/login.tsx (hoặc đường dẫn bạn đang dùng)
import BackButton from "@/components/ui/BackButton";
import { useLogin } from "@/hooks/auth/useLogin";
import { LoginData } from "@/interface/dto/response/account/loginDataResponse";
import { ApiResponse } from "@/interface/dto/response/apiResponse";
import { setAccessToken } from "@/utils/auth/authStorage";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";

const PRIMARY = "#2e8a8a";
const BG = "#f8f6f6";

type FieldErrors = {
  email?: string;
  password?: string;
  general?: string;
};

type AuthInputProps = {
  value: string;
  onChangeText: (text: string) => void;
  placeholder: string;
  secureTextEntry?: boolean;
  errorText?: string;
};

const AuthInput: React.FC<AuthInputProps> = ({
  value,
  onChangeText,
  placeholder,
  secureTextEntry,
  errorText,
}) => {
  return (
    <View>
      <TextInput
        style={[styles.input, errorText ? styles.inputErrorBorder : null]}
        placeholder={placeholder}
        placeholderTextColor="#9CA3AF"
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        autoCapitalize="none"
      />
      {errorText ? <Text style={styles.errorText}>{errorText}</Text> : null}
    </View>
  );
};

function mapLoginErrors(api?: ApiResponse<LoginData | null>): FieldErrors {
  const fieldErrors: FieldErrors = {};

  if (!api) {
    fieldErrors.general = "Không thể kết nối tới server. Vui lòng thử lại.";
    return fieldErrors;
  }

  if (!api.success && api.message) {
    // mấy case như "Email or password is incorrect" / "Account is locked"
    fieldErrors.general = api.message;
  }

  if (Array.isArray(api.errors)) {
    for (const err of api.errors) {
      if (!err) continue;

      if (typeof err === "string") {
        const lower = err.toLowerCase();
        if (lower.includes("email")) fieldErrors.email = err;
        else if (lower.includes("password")) fieldErrors.password = err;
        else
          fieldErrors.general = fieldErrors.general
            ? fieldErrors.general + "\n" + err
            : err;
      } else if (typeof err === "object") {
        const field = (err.field || err.fieldName || err.name) as
          | string
          | undefined;
        const message = (err.message ||
          err.defaultMessage ||
          JSON.stringify(err)) as string;

        if (field) {
          switch (field) {
            case "email":
              fieldErrors.email = message;
              break;
            case "password":
              fieldErrors.password = message;
              break;
            default:
              fieldErrors.general = fieldErrors.general
                ? fieldErrors.general + "\n" + message
                : message;
          }
        } else {
          fieldErrors.general = fieldErrors.general
            ? fieldErrors.general + "\n" + message
            : message;
        }
      }
    }
  }

  return fieldErrors;
}

export default function LoginScreen() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const router = useRouter();

  const { login, isPending } = useLogin();

  const handleLogin = async () => {
    setFieldErrors({}); // clear lỗi cũ

    const payload = {
      email: identifier.trim(),
      password,
    };

    try {
      const res = await login(payload);

      if (res.success && res.data?.accessToken) {
        await setAccessToken(res.data.accessToken);
        
        // Save userId to AsyncStorage for chat functionality
        if (res.data.id) {
          await AsyncStorage.setItem("userId", res.data.id.toString());
          console.log("[Login] Saved userId to storage:", res.data.id);
        }
        
        // nếu thích thì có thể Alert nhẹ:
        // Alert.alert("Thành công", res.message || "Login successful");
        router.replace("/(tabs)");
      } else {
        const mapped = mapLoginErrors(res as ApiResponse<LoginData | null>);
        setFieldErrors(mapped);
      }
    } catch (error: any) {
      const apiRes = error?.response?.data as
        | ApiResponse<LoginData | null>
        | undefined;

      // network error -> không có response
      if (!error?.response) {
        setFieldErrors({
          general:
            "Không thể kết nối tới server. Vui lòng kiểm tra Internet hoặc thử lại sau.",
        });
        return;
      }

      const mapped = mapLoginErrors(apiRes);
      setFieldErrors(mapped);
    }
  };

  const handleCreateAccount = () => {
    router.replace("/register");
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        {/* Header */}
        <View style={styles.header}>
          <BackButton />
        </View>

        {/* Logo */}
        <View style={styles.logoWrapper}>
          <Image
            source={require("@/assets/logo/app-logo-02.png")}
            style={styles.logo}
          />
        </View>

        {/* Form */}
        <View style={styles.form}>
          <Text style={styles.title}>Login</Text>
          <Text style={styles.subtitle}>
            Log in to continue connecting with your friends on Lumo.
          </Text>

          {fieldErrors.general ? (
            <Text style={styles.generalError}>{fieldErrors.general}</Text>
          ) : null}

          <AuthInput
            placeholder="Email"
            value={identifier}
            onChangeText={(text) => {
              setIdentifier(text);
              setFieldErrors((prev) => ({ ...prev, email: undefined }));
            }}
            errorText={fieldErrors.email}
          />

          <AuthInput
            placeholder="Password"
            value={password}
            onChangeText={(text) => {
              setPassword(text);
              setFieldErrors((prev) => ({
                ...prev,
                password: undefined,
              }));
            }}
            secureTextEntry
            errorText={fieldErrors.password}
          />

          <TouchableOpacity
            style={[styles.loginButton, isPending && { opacity: 0.6 }]}
            onPress={handleLogin}
            disabled={isPending}
          >
            <Text style={styles.loginButtonText}>
              {isPending ? "Logging in..." : "Login"}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity>
            <Text style={styles.forgotText}>Forgot password?</Text>
          </TouchableOpacity>
        </View>

        {/* Bottom */}
        <View style={styles.bottomArea}>
          <TouchableOpacity
            style={styles.createButton}
            onPress={handleCreateAccount}
          >
            <Text style={styles.createButtonText}>Create an account</Text>
          </TouchableOpacity>

          <Text style={styles.footerBrand}>© Lumo</Text>
        </View>
      </KeyboardAvoidingView>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG,
    paddingHorizontal: 24,
    paddingTop: 48,
    paddingBottom: 24,
    justifyContent: "space-between",
  },
  header: {
    marginBottom: 8,
  },
  logoWrapper: {
    alignItems: "center",
    marginBottom: 16,
  },
  logo: {
    width: 260,
    resizeMode: "contain",
  },
  form: {
    gap: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: "#6B7280",
    marginBottom: 16,
  },
  input: {
    height: 48,
    borderRadius: 12,
    paddingHorizontal: 16,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#D1D5DB",
    color: "#111827",
    fontSize: 15,
  },
  inputErrorBorder: {
    borderColor: "#DC2626",
  },
  errorText: {
    marginTop: 4,
    fontSize: 12,
    color: "#DC2626",
  },
  generalError: {
    marginBottom: 8,
    fontSize: 13,
    color: "#DC2626",
  },
  loginButton: {
    height: 48,
    borderRadius: 999,
    backgroundColor: PRIMARY,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 12,
  },
  loginButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  forgotText: {
    marginTop: 10,
    alignSelf: "center",
    color: "#4B5563",
    fontSize: 14,
  },
  bottomArea: {
    alignItems: "center",
    gap: 12,
    marginTop: 16,
  },
  createButton: {
    height: 46,
    borderRadius: 999,
    backgroundColor: "#111827",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 32,
  },
  createButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
  },
  footerBrand: {
    color: "#6B7280",
    fontSize: 12,
    marginTop: 4,
  },
});
