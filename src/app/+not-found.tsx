import { Link } from "expo-router";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import EmptyState from "@/components/EmptyState";
import { FontSize, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

export default function NotFoundScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={{
        flex: 1,
        padding: Spacing.md,
        paddingBottom: Spacing.md + insets.bottom,
      }}
    >
      <EmptyState
        title="Page not found"
        message="This address does not match a SubTrack screen."
      />
      <Link
        href="/"
        replace
        style={{
          color: theme.primary,
          fontSize: FontSize.body,
          padding: Spacing.md,
          textAlign: "center",
        }}
      >
        Back to the list
      </Link>
    </View>
  );
}
