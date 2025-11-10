import React from "react";
import { Button, StyleSheet, View } from "react-native";
import Toast from "react-native-toast-message";

export default function TestToast() {
  const testSuccessToast = () => {
    Toast.show({
      type: "success", // Kiểu success
      text1: "Success ", // Tiêu đề
      text2: "The operation was completed successfully.", // Mô tả
    });
  };

  const testErrorToast = () => {
    Toast.show({
      type: "error", // Kiểu error
      text1: "Error ", // Tiêu đề
      text2: "Something went wrong. Please try again.", // Mô tả lỗi
    });
  };

  const testInfoToast = () => {
    Toast.show({
      type: "info", // Kiểu info
      text1: "Information ", // Tiêu đề
      text2: "This is an important info message for the user.", // Mô tả thông tin
    });
  };
  return (
    <View style={styles.container}>
      <Button title="Test Success" onPress={testSuccessToast} />
      <Button title="Test Error" onPress={testErrorToast} />
      <Button title="Test Info" onPress={testInfoToast} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 20,
  },
});
