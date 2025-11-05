import BackButton from "@/components/ui/BackButton";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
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

type RegisterFormProps = {
  form: RegisterFormState;
  onChange: (field: keyof RegisterFormState, value: string) => void;
  onSubmit: () => void;
  onNavigateLogin: () => void;
  step: number;
  totalSteps: number;
  onNext: () => void;
  onPrev: () => void;
};

const AuthInput: React.FC<TextInputProps & { containerStyle?: object }> = ({
  containerStyle,
  ...props
}) => {
  return (
    <View style={containerStyle}>
      <TextInput
        {...props}
        style={[styles.input, props.style]}
        placeholderTextColor="#9CA3AF"
      />
    </View>
  );
};

const RegisterForm: React.FC<RegisterFormProps> = ({
  form,
  onChange,
  onSubmit,
  onNavigateLogin,
  step,
  totalSteps,
  onNext,
  onPrev,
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
      {/* Tiêu đề + mô tả */}
      <Text style={styles.title}>Create your account</Text>
      <Text style={styles.subtitle}>
        Join Lumo and start chatting with your friends in seconds.
      </Text>

      {/* Progress */}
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

      {/* Fields theo step */}
      {step === 1 && (
        <>
          <AuthInput
            placeholder="Full name"
            value={form.fullName}
            onChangeText={(v) => onChange("fullName", v)}
          />
          <AuthInput
            placeholder="Display name"
            value={form.displayName}
            onChangeText={(v) => onChange("displayName", v)}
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
          />
          <AuthInput
            placeholder="Phone number"
            keyboardType="phone-pad"
            value={form.phone}
            onChangeText={(v) => onChange("phone", v)}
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
          />
          <AuthInput
            placeholder="Confirm password"
            secureTextEntry
            value={form.confirmPassword}
            onChangeText={(v) => onChange("confirmPassword", v)}
          />
        </>
      )}

      {/* Nút chính */}
      <TouchableOpacity style={styles.primaryButton} onPress={handlePrimary}>
        <Text style={styles.primaryButtonText}>
          {isLastStep ? "Sign up" : "Continue"}
        </Text>
      </TouchableOpacity>

      {/* Nút back giữa các bước */}
      {step > 1 && (
        <TouchableOpacity style={styles.secondaryTextButton} onPress={onPrev}>
          <Text style={styles.secondaryTextButtonText}>
            Back to previous step
          </Text>
        </TouchableOpacity>
      )}

      {/* Link đã có tài khoản */}
      <TouchableOpacity onPress={onNavigateLogin}>
        <Text style={styles.haveAccountText}>
          Already have an account?{" "}
          <Text style={styles.haveAccountHighlight}>Login</Text>
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default function RegisterScreen() {
  const router = useRouter();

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

  const handleChange = (field: keyof RegisterFormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    // TODO: bạn có thể validate sơ sơ từng step ở đây
    if (step < TOTAL_STEPS) {
      setStep((s) => s + 1);
    }
  };

  const handlePrev = () => {
    if (step > 1) {
      setStep((s) => s - 1);
    }
  };

  const handleRegister = () => {
    console.log("Register data:", form);
    // TODO: call API register với RegisterRequest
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
          {/* Back + logo giống login */}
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
            onChange={handleChange}
            onSubmit={handleRegister}
            onNavigateLogin={handleNavigateLogin}
            step={step}
            totalSteps={TOTAL_STEPS}
            onNext={handleNext}
            onPrev={handlePrev}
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
