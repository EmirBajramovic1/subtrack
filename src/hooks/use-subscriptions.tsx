import type { ReactNode } from "react";
import { createContext, useContext, useEffect, useState } from "react";

import { fetchSubscriptions } from "@/data/api";
import type { Subscription } from "@/types";

type SubscriptionsContextValue = {
  subscriptions: Subscription[];
  status: "loading" | "error" | "ready";
  refreshing: boolean;
  retry: () => void;
  refresh: () => Promise<void>;
  deleteSubscription: (id: string) => void;
};

const SubscriptionsContext = createContext<SubscriptionsContextValue | null>(
  null,
);

export function SubscriptionsProvider({ children }: { children: ReactNode }) {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [status, setStatus] =
    useState<SubscriptionsContextValue["status"]>("loading");
  const [refreshing, setRefreshing] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let ignore = false;

    async function loadSubscriptions() {
      try {
        const data = await fetchSubscriptions();

        if (!ignore) {
          setSubscriptions(data);
          setStatus("ready");
        }
      } catch {
        if (!ignore) setStatus("error");
      }
    }

    loadSubscriptions();

    return () => {
      ignore = true;
    };
  }, [attempt]);

  function retry() {
    setStatus("loading");
    setAttempt((previous) => previous + 1);
  }

  async function refresh() {
    if (refreshing || status === "loading") return;

    setRefreshing(true);

    try {
      const data = await fetchSubscriptions();
      setSubscriptions(data);
      setStatus("ready");
    } finally {
      setRefreshing(false);
    }
  }

  function deleteSubscription(id: string) {
    setSubscriptions((list) =>
      list.filter((subscription) => subscription.id !== id),
    );
  }

  return (
    <SubscriptionsContext.Provider
      value={{
        subscriptions,
        status,
        refreshing,
        retry,
        refresh,
        deleteSubscription,
      }}
    >
      {children}
    </SubscriptionsContext.Provider>
  );
}

export function useSubscriptions() {
  const context = useContext(SubscriptionsContext);

  if (!context) {
    throw new Error(
      "useSubscriptions must be used within SubscriptionsProvider",
    );
  }

  return context;
}
