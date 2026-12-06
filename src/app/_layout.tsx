import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useColorScheme } from "react-native";

import { useHeaderOptions } from "@/hooks/use-header-options";
import { SubscriptionsProvider } from "@/hooks/use-subscriptions";
import { useTheme } from "@/hooks/use-theme";

export const unstable_settings = { initialRouteName: "(tabs)" };

export default function RootLayout() {
  const headerOptions = useHeaderOptions();
  const theme = useTheme();
  const scheme = useColorScheme();
  const navigationTheme = scheme === "dark" ? DarkTheme : DefaultTheme;

  return (
    <ThemeProvider
      value={{
        ...navigationTheme,
        colors: {
          ...navigationTheme.colors,
          primary: theme.primary,
          background: theme.background,
          card: theme.card,
          text: theme.text,
          border: theme.border,
        },
      }}
    >
      <SubscriptionsProvider>
        <StatusBar style="auto" />
        <Stack screenOptions={headerOptions}>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="about" options={{ title: "About SubTrack" }} />
          <Stack.Screen
            name="new-subscription"
            options={{ title: "Add subscription", presentation: "modal" }}
          />
          <Stack.Screen
            name="edit-subscription/[id]"
            options={{ title: "Edit subscription", presentation: "modal" }}
          />
          <Stack.Screen
            name="+not-found"
            options={{ title: "Page not found" }}
          />
        </Stack>
      </SubscriptionsProvider>
    </ThemeProvider>
  );
}
