import type { Subscription } from "@/types";
import { subscriptions } from "./subscriptions";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchSubscriptions(
  options: { fail?: boolean } = {},
): Promise<Subscription[]> {
  await wait(800);

  if (options.fail) throw new Error("Could not load subscriptions");

  return subscriptions;
}

export function getSubscription(id: string): Subscription | undefined {
  return subscriptions.find((subscription) => subscription.id === id);
}
