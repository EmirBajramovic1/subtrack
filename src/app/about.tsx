import { ScrollView, Text } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import BackToList from "@/components/BackToList";
import { FontSize, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

export default function AboutScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      contentContainerStyle={{
        width: "100%",
        maxWidth: 600,
        alignSelf: "center",
        padding: Spacing.md,
        paddingBottom: Spacing.md + insets.bottom,
        gap: Spacing.md,
      }}
    >
      <Text
        style={{
          color: theme.text,
          fontSize: FontSize.hero,
          fontWeight: "bold",
        }}
      >
        SubTrack
      </Text>
      <Text style={{ color: theme.text, fontSize: FontSize.body }}>
        Track recurring subscriptions, compare monthly and yearly costs, and
        keep upcoming renewal dates in view.
      </Text>
      <Text style={{ color: theme.muted, fontSize: FontSize.body }}>
        Built with Expo, React Native and TypeScript for IT 3003 Cross-Platform
        Development at International Burch University. SubTrack currently uses
        demo data; changes are not saved permanently.
      </Text>
      <BackToList />
    </ScrollView>
  );
}
