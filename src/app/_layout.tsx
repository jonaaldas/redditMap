import "../global.css";

import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from "expo-router";
import { useColorScheme } from "react-native";

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <Stack
        screenOptions={{
          headerLargeTitle: true,
          headerShadowVisible: false,
          headerTransparent: true,
          contentStyle: { backgroundColor: "transparent" },
        }}>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="(auth)/sign-in" options={{ title: "Sign In", headerShown: false }} />
        <Stack.Screen name="(auth)/sign-up" options={{ title: "Create Account", headerShown: false }} />
        <Stack.Screen name="(app)/dashboard" options={{ title: "Reddit Maps" }} />
        <Stack.Screen name="(app)/map" options={{ title: "Map" }} />
      </Stack>
    </ThemeProvider>
  );
}
