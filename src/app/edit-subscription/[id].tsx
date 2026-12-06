import { Stack, useLocalSearchParams } from "expo-router";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import BackToList from "@/components/BackToList";
import EmptyState from "@/components/EmptyState";
import SubscriptionForm from "@/components/SubscriptionForm";
import SubscriptionLoadState from "@/components/SubscriptionLoadState";
import { Spacing } from "@/constants/theme";
import { updateSubscription } from "@/data/api";
import {
  useReloadSubscriptionsOnFocus,
  useSubscriptions,
} from "@/hooks/use-subscriptions";
import { toFormValues } from "@/utils/subscription-form";

export default function EditSubscriptionScreen() {
  useReloadSubscriptionsOnFocus();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { subscriptions, status, applySubscription } = useSubscriptions();
  const insets = useSafeAreaInsets();
  const subscription = subscriptions.find((item) => item.id === id);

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
    <SubscriptionForm
      key={subscription.id}
      initialValues={toFormValues(subscription)}
      submitLabel="Save changes"
      onSubmit={async (input) => {
        applySubscription(await updateSubscription(subscription.id, input));
      }}
    />
  );
}
