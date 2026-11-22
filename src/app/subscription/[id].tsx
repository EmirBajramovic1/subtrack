import { Stack, useLocalSearchParams } from "expo-router";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import BackToList from "@/components/BackToList";
import EmptyState from "@/components/EmptyState";
import SubscriptionDetails from "@/components/SubscriptionDetails";
import { Spacing } from "@/constants/theme";
import { getSubscription } from "@/data/api";

export default function SubscriptionDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const subscription = typeof id === "string" ? getSubscription(id) : undefined;
  const insets = useSafeAreaInsets();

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
      <Stack.Screen options={{ title: subscription.service_name }} />
      <SubscriptionDetails subscription={subscription} />
    </>
  );
}
