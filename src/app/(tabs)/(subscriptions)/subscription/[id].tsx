import { Link, Stack, useLocalSearchParams } from "expo-router";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import BackToList from "@/components/BackToList";
import EmptyState from "@/components/EmptyState";
import SubscriptionDetails from "@/components/SubscriptionDetails";
import SubscriptionLoadState from "@/components/SubscriptionLoadState";
import { Spacing } from "@/constants/theme";
import {
  useReloadSubscriptionsOnFocus,
  useSubscriptions,
} from "@/hooks/use-subscriptions";
import { useTheme } from "@/hooks/use-theme";

export default function SubscriptionDetailsScreen() {
  useReloadSubscriptionsOnFocus();
  const theme = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { subscriptions, status } = useSubscriptions();
  const subscription = subscriptions.find((item) => item.id === id);
  const insets = useSafeAreaInsets();

  if (status !== "ready") return <SubscriptionLoadState />;

  if (!subscription) {
    return (
      <View
        style={{
          flex: 1,
          padding: Spacing.md,
          paddingBottom: Spacing.md + insets.bottom,
        }}
      >
        <Stack.Screen options={{ title: "Subscription not found" }} />
        <EmptyState
          title="Subscription not found"
          message="This subscription does not exist. Return to the list to choose another."
        />
        <BackToList />
      </View>
    );
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: subscription.service_name,
          headerRight: () => (
            <Link
              href={{
                pathname: "/edit-subscription/[id]",
                params: { id: subscription.id },
              }}
              style={{
                color: theme.primary,
                fontSize: 16,
                paddingHorizontal: Spacing.sm,
                paddingVertical: 12,
                minHeight: 44,
              }}
            >
              Edit
            </Link>
          ),
        }}
      />
      <SubscriptionDetails subscription={subscription} />
    </>
  );
}
