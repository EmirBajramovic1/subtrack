import { router, Stack } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { FontSize, Radius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

export default function NewSubscriptionScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  function close() {
    if (router.canGoBack()) router.back();
    else router.replace("/");
  }

  return (
    <>
      <Stack.Screen
        options={{
          headerLeft: () => (
            <Pressable
              accessibilityRole="button"
              onPress={close}
              style={styles.cancel}
            >
              <Text style={{ color: theme.primary, fontSize: FontSize.body }}>
                Cancel
              </Text>
            </Pressable>
          ),
        }}
      />
      <ScrollView
        contentContainerStyle={[
          styles.container,
          { paddingBottom: Spacing.lg + insets.bottom },
        ]}
      >
        <Text style={[styles.title, { color: theme.text }]}>
          Add a subscription
        </Text>
        <Text style={[styles.message, { color: theme.muted }]}>
          Keep all your recurring expenses in one place.
        </Text>
        <Pressable
          accessibilityRole="button"
          onPress={close}
          style={({ pressed }) => [
            styles.done,
            { backgroundColor: theme.primary, opacity: pressed ? 0.6 : 1 },
          ]}
        >
          <Text style={[styles.doneLabel, { color: theme.onPrimary }]}>
            Done
          </Text>
        </Pressable>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    maxWidth: 600,
    alignSelf: "center",
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  title: { fontSize: FontSize.hero, fontWeight: "bold" },
  message: { fontSize: FontSize.body, lineHeight: 24 },
  cancel: {
    minHeight: 44,
    justifyContent: "center",
    paddingHorizontal: Spacing.sm,
  },
  done: {
    minHeight: 48,
    padding: Spacing.md,
    borderRadius: Radius.md,
    alignItems: "center",
  },
  doneLabel: { fontSize: FontSize.body, fontWeight: "bold" },
});
