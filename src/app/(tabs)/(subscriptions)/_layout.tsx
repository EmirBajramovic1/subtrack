import { Link, Stack } from "expo-router";
import { View } from "react-native";

import { FontSize, Spacing } from "@/constants/theme";
import { useHeaderOptions } from "@/hooks/use-header-options";
import { useTheme } from "@/hooks/use-theme";

export const unstable_settings = { initialRouteName: "index" };

export default function SubscriptionsLayout() {
  const headerOptions = useHeaderOptions();
  const theme = useTheme();
  const linkStyle = {
    color: theme.primary,
    fontSize: FontSize.body,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.sm,
    minHeight: 44,
  };

  return (
    <Stack screenOptions={headerOptions}>
      <Stack.Screen
        name="index"
        options={{
          title: "My subscriptions",
          headerRight: () => (
            <View
              style={{
                flexDirection: "row",
                paddingTop: 8,
                paddingHorizontal: 6,
              }}
            >
              <Link href="/about" style={linkStyle}>
                About
              </Link>
              <Link href="/new-subscription" style={linkStyle}>
                Add
              </Link>
            </View>
          ),
        }}
      />
      <Stack.Screen name="subscription/[id]" options={{ title: "" }} />
    </Stack>
  );
}
