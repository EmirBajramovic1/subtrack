import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { FontSize, Radius, Spacing } from "@/constants/theme";
import { useSubscriptions } from "@/hooks/use-subscriptions";
import { useTheme } from "@/hooks/use-theme";

export default function SubscriptionLoadState() {
  const theme = useTheme();
  const { status, retry } = useSubscriptions();

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {status === "loading" ? (
        <ActivityIndicator size="large" color={theme.primary} />
      ) : status === "error" ? (
        <>
          <Text style={[styles.message, { color: theme.text }]}>
            Could not load subscriptions
          </Text>
          <Pressable
            accessibilityRole="button"
            onPress={retry}
            style={({ pressed }) => [
              styles.button,
              { backgroundColor: theme.primary, opacity: pressed ? 0.6 : 1 },
            ]}
          >
            <Text style={[styles.label, { color: theme.onPrimary }]}>
              Try again
            </Text>
          </Pressable>
        </>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.md,
    padding: Spacing.lg,
  },
  message: { fontSize: FontSize.body, textAlign: "center" },
  button: { minHeight: 44, padding: Spacing.md, borderRadius: Radius.sm },
  label: { fontSize: FontSize.body, fontWeight: "bold" },
});
