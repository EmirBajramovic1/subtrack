import type { Subscription, SubscriptionInput } from "@/types";
import { subscriptions } from "./subscriptions";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchSubscriptions(
  options: { fail?: boolean } = {},
): Promise<Subscription[]> {
  await wait(800);

  if (options.fail) throw new Error("Could not load subscriptions");

  return [...subscriptions];
}

let nextId = 1;

export async function saveSubscription(input: SubscriptionInput): Promise<Subscription> {
  await wait(600);

  const subscription: Subscription = {
    ...input,
    id: `subscription-${Date.now()}-${nextId++}`,
    user_id: "demo-user",
    created_at: new Date().toISOString(),
  };

  subscriptions.unshift(subscription);
  return subscription;
}

export async function updateSubscription(id: string, input: SubscriptionInput): Promise<Subscription> {
  await wait(600);
  const index = subscriptions.findIndex((subscription) => subscription.id === id);

  if (index === -1) throw new Error("Subscription not found");

  const subscription = { ...subscriptions[index], ...input };
  subscriptions[index] = subscription;
  return subscription;
}

export function removeSubscription(id: string) {
  const index = subscriptions.findIndex((subscription) => subscription.id === id);
  if (index !== -1) subscriptions.splice(index, 1);
}
