import SubscriptionForm from "@/components/SubscriptionForm";
import { saveSubscription } from "@/data/api";
import { useSubscriptions } from "@/hooks/use-subscriptions";
import { emptySubscriptionValues } from "@/utils/subscription-form";

export default function NewSubscriptionScreen() {
  const { applySubscription } = useSubscriptions();

  return (
    <SubscriptionForm
      initialValues={emptySubscriptionValues}
      submitLabel="Save subscription"
      onSubmit={async (input) => {
        applySubscription(await saveSubscription(input));
      }}
    />
  );
}
