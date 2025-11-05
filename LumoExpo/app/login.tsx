import BackButton from "@/components/ui/BackButton";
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

export default function LoginScreen() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = () => {
    console.log("Login with:", { identifier, password });
    router.replace("/(tabs)");
  };

  const handleCreateAccount = () => {
    router.replace("/register");
    console.log("Go to register");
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

          <TextInput
            style={styles.input}
            placeholder="Email or phone number"
            placeholderTextColor="#9CA3AF"
            value={identifier}
            onChangeText={setIdentifier}
          />
          <TextInput
            style={styles.input}
            placeholder="Password"
            placeholderTextColor="#9CA3AF"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
            <Text style={styles.loginButtonText}>Login</Text>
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

const PRIMARY = "#2e8a8a";
const BG = "#f8f6f6";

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
