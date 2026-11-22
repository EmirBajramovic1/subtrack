import { Link, Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

import { FontSize } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

export default function RootLayout() {
  const theme = useTheme();

  return (
    <>
      <StatusBar style="auto" />

      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: theme.background,
          },
          headerTintColor: theme.text,
          headerShadowVisible: false,
          contentStyle: {
            backgroundColor: theme.background,
          },
        }}
      >
        <Stack.Screen
          name="index"
          options={{
            title: "My subscriptions",
            headerRight: () => (
              <Link
                href="/about"
                style={{
                  color: theme.primary,
                  fontSize: FontSize.body,
                  paddingHorizontal: 10,
                }}
              >
                About
              </Link>
            ),
          }}
        />
        <Stack.Screen name="about" options={{ title: "About SubTrack" }} />
        <Stack.Screen name="subscription/[id]" options={{ title: "" }} />
        <Stack.Screen name="+not-found" options={{ title: "Page not found" }} />
      </Stack>
    </>
  );
}
