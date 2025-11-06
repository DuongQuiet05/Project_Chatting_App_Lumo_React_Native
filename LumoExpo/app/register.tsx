// app/(auth)/register.tsx (hoặc đường dẫn bạn đang dùng)
import BackButton from "@/components/ui/BackButton";
import { useRegister } from "@/hooks/auth/useRegister";
import { ApiResponse } from "@/interface/dto/response/apiResponse";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";

const PRIMARY = "#2e8a8a";
const BG = "#f8f6f6";

type RegisterFormState = {
  fullName: string;
  displayName: string;
  email: string;
  password: string;
  confirmPassword: string;
  phone: string;
};

type RegisterField = keyof RegisterFormState;

type FieldErrors = Partial<Record<RegisterField, string>> & {
  general?: string;
};

type RegisterFormProps = {
  form: RegisterFormState;
  errors: FieldErrors;
  onChange: (field: RegisterField, value: string) => void;
  onSubmit: () => void;
  onNavigateLogin: () => void;
  step: number;
  totalSteps: number;
  onNext: () => void;
  onPrev: () => void;
  isSubmitting: boolean;
};

const AuthInput: React.FC<
  TextInputProps & { containerStyle?: object; errorText?: string }
> = ({ containerStyle, errorText, ...props }) => {
  return (
    <View style={containerStyle}>
      <TextInput
        {...props}
        style={[
          styles.input,
          props.style,
          errorText ? styles.inputErrorBorder : null,
        ]}
        placeholderTextColor="#9CA3AF"
      />
      {errorText ? <Text style={styles.errorText}>{errorText}</Text> : null}
    </View>
  );
};

const RegisterForm: React.FC<RegisterFormProps> = ({
  form,
  errors,
  onChange,
  onSubmit,
  onNavigateLogin,
  step,
  totalSteps,
  onNext,
  onPrev,
  isSubmitting,
}) => {
  const isLastStep = step === totalSteps;

  const handlePrimary = () => {
    if (isLastStep) {
      onSubmit();
    } else {
      onNext();
    }
  };

  return (
    <View style={styles.form}>
      <Text style={styles.title}>Create your account</Text>
      <Text style={styles.subtitle}>
        Join Lumo and start chatting with your friends in seconds.
      </Text>

      <View style={styles.progressContainer}>
        <View style={styles.progressTrack}>
          <View
            style={[
              styles.progressThumb,
              { width: `${(step / totalSteps) * 100}%` },
            ]}
          />
        </View>
        <Text style={styles.progressLabel}>
          Step {step} of {totalSteps}
        </Text>
      </View>

      {/* lỗi chung (ví dụ: "Register failed" hoặc lỗi không map được field) */}
      {errors.general ? (
        <Text style={styles.generalError}>{errors.general}</Text>
      ) : null}

      {step === 1 && (
        <>
          <AuthInput
            placeholder="Full name"
            value={form.fullName}
            onChangeText={(v) => onChange("fullName", v)}
            errorText={errors.fullName}
          />
          <AuthInput
            placeholder="Display name"
            value={form.displayName}
            onChangeText={(v) => onChange("displayName", v)}
            errorText={errors.displayName}
          />
        </>
      )}

      {step === 2 && (
        <>
          <AuthInput
            placeholder="Email"
            keyboardType="email-address"
            autoCapitalize="none"
            value={form.email}
            onChangeText={(v) => onChange("email", v)}
            errorText={errors.email}
          />
          <AuthInput
            placeholder="Phone number"
            keyboardType="phone-pad"
            value={form.phone}
            onChangeText={(v) => onChange("phone", v)}
            errorText={errors.phone}
          />
        </>
      )}

      {step === 3 && (
        <>
          <AuthInput
            placeholder="Password"
            secureTextEntry
            value={form.password}
            onChangeText={(v) => onChange("password", v)}
            errorText={errors.password}
          />
          <AuthInput
            placeholder="Confirm password"
            secureTextEntry
            value={form.confirmPassword}
            onChangeText={(v) => onChange("confirmPassword", v)}
            errorText={errors.confirmPassword}
          />
        </>
      )}

      <TouchableOpacity
        style={[styles.primaryButton, isSubmitting && { opacity: 0.6 }]}
        onPress={handlePrimary}
        disabled={isSubmitting}
      >
        <Text style={styles.primaryButtonText}>
          {isSubmitting ? "Processing..." : isLastStep ? "Sign up" : "Continue"}
        </Text>
      </TouchableOpacity>

      {step > 1 && (
        <TouchableOpacity style={styles.secondaryTextButton} onPress={onPrev}>
          <Text style={styles.secondaryTextButtonText}>
            Back to previous step
          </Text>
        </TouchableOpacity>
      )}

      <TouchableOpacity onPress={onNavigateLogin}>
        <Text style={styles.haveAccountText}>
          Already have an account?{" "}
          <Text style={styles.haveAccountHighlight}>Login</Text>
        </Text>
      </TouchableOpacity>
    </View>
  );
};

// ------- util map lỗi từ BE -> FieldErrors --------

function mapApiErrors(api?: ApiResponse<any>): FieldErrors {
  const fieldErrors: FieldErrors = {};

  if (!api) {
    fieldErrors.general = "Register failed. Please try again.";
    return fieldErrors;
  }

  if (!api.success && api.message) {
    // message chung, ví dụ "Email already exists"
    fieldErrors.general = api.message;
  }

  if (Array.isArray(api.errors)) {
    for (const err of api.errors) {
      if (!err) continue;

      // Trường hợp errors là string
      if (typeof err === "string") {
        const lower = err.toLowerCase();

        if (lower.includes("full name")) fieldErrors.fullName = err;
        else if (lower.includes("display name")) fieldErrors.displayName = err;
        else if (lower.includes("email")) fieldErrors.email = err;
        else if (lower.includes("phone")) fieldErrors.phone = err;
        else if (lower.includes("confirm") || lower.includes("confirmation"))
          fieldErrors.confirmPassword = err;
        else if (lower.includes("password")) fieldErrors.password = err;
        else {
          fieldErrors.general = fieldErrors.general
            ? fieldErrors.general + "\n" + err
            : err;
        }
      }

      // Trường hợp errors là object: { field: "email", message: "..." }
      else if (typeof err === "object") {
        const field = (err.field || err.fieldName || err.name) as
          | string
          | undefined;
        const message = (err.message ||
          err.defaultMessage ||
          JSON.stringify(err)) as string;

        if (field) {
          switch (field) {
            case "fullName":
              fieldErrors.fullName = message;
              break;
            case "displayName":
              fieldErrors.displayName = message;
              break;
            case "email":
              fieldErrors.email = message;
              break;
            case "phone":
              fieldErrors.phone = message;
              break;
            case "password":
              fieldErrors.password = message;
              break;
            case "confirmPassword":
              fieldErrors.confirmPassword = message;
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

// ------------ Screen ------------

export default function RegisterScreen() {
  const router = useRouter();
  const { register, isPending } = useRegister();

  const [form, setForm] = useState<RegisterFormState>({
    fullName: "",
    displayName: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
  });

  const [step, setStep] = useState(1);
  const TOTAL_STEPS = 3;

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  const handleChange = (field: RegisterField, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    // gõ lại thì xoá lỗi của field đó cho đỡ khó chịu
    setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleNext = () => {
    if (step < TOTAL_STEPS) {
      setStep((s) => s + 1);
    }
  };

  const handlePrev = () => {
    if (step > 1) {
      setStep((s) => s - 1);
    }
  };

  const handleRegister = async () => {
    setFieldErrors({}); // clear lỗi cũ

    const payload = {
      fullName: form.fullName.trim(),
      displayName: form.displayName.trim(),
      email: form.email.trim(),
      password: form.password,
      confirmPassword: form.confirmPassword,
      phone: form.phone.trim(),
    };

    try {
      const res = await register(payload);

      if (res.success) {
        Alert.alert("Thành công", res.message || "Register successfully!", [
          {
            text: "OK",
            onPress: () => router.replace("/login"),
          },
        ]);
      } else {
        const mapped = mapApiErrors(res);
        setFieldErrors(mapped);

        // nếu muốn, có thể auto nhảy về step chứa lỗi đầu tiên:
        if (mapped.email || mapped.phone) setStep(2);
        else if (mapped.password || mapped.confirmPassword) setStep(3);
        else if (mapped.fullName || mapped.displayName) setStep(1);
      }
    } catch (error: any) {
      const apiRes = error?.response?.data as ApiResponse<null> | undefined;
      const mapped = mapApiErrors(apiRes);
      setFieldErrors(mapped);

      // cũng auto chuyển step như trên
      if (mapped.email || mapped.phone) setStep(2);
      else if (mapped.password || mapped.confirmPassword) setStep(3);
      else if (mapped.fullName || mapped.displayName) setStep(1);

      if (!apiRes) {
        Alert.alert("Lỗi", "Không thể kết nối tới server.");
      }
    }
  };

  const handleNavigateLogin = () => {
    router.replace("/login");
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <View style={styles.header}>
            <BackButton />
          </View>

          <View style={styles.logoWrapper}>
            <Image
              source={require("@/assets/logo/app-logo-02.png")}
              style={styles.logo}
            />
          </View>

          <RegisterForm
            form={form}
            errors={fieldErrors}
            onChange={handleChange}
            onSubmit={handleRegister}
            onNavigateLogin={handleNavigateLogin}
            step={step}
            totalSteps={TOTAL_STEPS}
            onNext={handleNext}
            onPrev={handlePrev}
            isSubmitting={isPending}
          />
        </ScrollView>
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
  },
  scrollContent: {
    flexGrow: 1,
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
  progressContainer: {
    marginBottom: 16,
  },
  progressTrack: {
    height: 6,
    borderRadius: 999,
    backgroundColor: "#E5E7EB",
    overflow: "hidden",
  },
  progressThumb: {
    height: 6,
    borderRadius: 999,
    backgroundColor: PRIMARY,
  },
  progressLabel: {
    marginTop: 6,
    fontSize: 12,
    color: "#6B7280",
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
  primaryButton: {
    height: 48,
    borderRadius: 999,
    backgroundColor: PRIMARY,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 12,
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  secondaryTextButton: {
    marginTop: 8,
    alignSelf: "center",
  },
  secondaryTextButtonText: {
    fontSize: 14,
    color: "#4B5563",
  },
  haveAccountText: {
    marginTop: 16,
    color: "#4B5563",
    textAlign: "center",
    fontSize: 14,
  },
  haveAccountHighlight: {
    color: PRIMARY,
    fontWeight: "600",
  },
});
