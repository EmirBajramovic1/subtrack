import { router } from "expo-router";
import { Pressable, StyleSheet, Text } from "react-native";

import { FontSize, Radius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

export default function BackToList() {
  const theme = useTheme();

  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => {
        if (router.canGoBack()) router.back();
        else router.replace("/");
      }}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: theme.primary, opacity: pressed ? 0.6 : 1 },
      ]}
    >
      <Text
        style={{
          color: theme.onPrimary,
          fontSize: FontSize.body,
          fontWeight: "bold",
        }}
      >
        Back to the list
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 44,
    padding: Spacing.md,
    borderRadius: Radius.md,
    alignItems: "center",
  },
});
