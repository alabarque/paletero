import "./global.css";

import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { HomeScreen } from "./src/features/home/screens/home-screen";
import { HomeScreenProvider } from "./src/providers/home-screen-provider";
import { LocaleProvider } from "./src/providers/locale-provider";

export default function App(): JSX.Element {
  return (
    <SafeAreaProvider>
      <LocaleProvider>
        <HomeScreenProvider>
          <StatusBar style="light" />
          <HomeScreen />
        </HomeScreenProvider>
      </LocaleProvider>
    </SafeAreaProvider>
  );
}
