// src/constants/BaseUrl.ts
import Constants from "expo-constants";
import { NativeModules, Platform } from "react-native";

function getHostFromScriptURL() {
  try {
    const scriptURL = NativeModules.SourceCode?.scriptURL as string | undefined;

    // console.log("scriptURL =", scriptURL);

    if (!scriptURL) return null;

    const match = scriptURL.match(/:\/\/(.*):\d+/);
    if (match && match[1]) {
      const host = match[1];
      // console.log("Host from scriptURL =", host);
      return host;
    }
  } catch (e) {
    console.log("Cannot read scriptURL:", e);
  }
  return null;
}

function getHostFromExpoConstants() {
  try {
    const hostUri = Constants.expoConfig?.hostUri as string | undefined;
    // console.log("hostUri from Constants =", hostUri);

    if (!hostUri) return null;

    // ví dụ: "172.20.10.2:19000"
    const host = hostUri.split(":")[0];
    // console.log("Host from hostUri =", host);
    return host;
  } catch (e) {
    console.log("Cannot read hostUri:", e);
  }
  return null;
}

function getFallbackHost() {
  if (Platform.OS === "android") {
    return "10.0.2.2";
  }
  return "localhost";
}

const host =
  getHostFromScriptURL() || getHostFromExpoConstants() || getFallbackHost();

const BACKEND_PORT = 8080;

export const BASE_URL = `http://${host}:${BACKEND_PORT}`;
export const WS_URL =
  BASE_URL.replace(/^http/, "ws").replace(/\/api\/v1\/?$/, "") +
  "/ws-chat/websocket";
// console.log("BASE_URL =", BASE_URL);
