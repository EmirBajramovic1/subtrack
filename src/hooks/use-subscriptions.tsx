import { useFocusEffect } from "expo-router";
import type { ReactNode } from "react";
import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
} from "react";

import { fetchSubscriptions, removeSubscription } from "@/data/api";
import type { Subscription } from "@/types";

type SubscriptionsContextValue = {
  subscriptions: Subscription[];
  status: "loading" | "error" | "ready";
  refreshing: boolean;
  retry: () => void;
  reload: () => Promise<void>;
  refresh: () => Promise<void>;
  deleteSubscription: (id: string) => void;
  applySubscription: (subscription: Subscription) => void;
};

const SubscriptionsContext = createContext<SubscriptionsContextValue | null>(
  null,
);

export function SubscriptionsProvider({ children }: { children: ReactNode }) {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [status, setStatus] =
    useState<SubscriptionsContextValue["status"]>("loading");
  const [refreshing, setRefreshing] = useState(false);
  const request = useRef(0);
  const refreshPending = useRef(false);

  const reload = useCallback(async () => {
    const current = ++request.current;
    try {
      const data = await fetchSubscriptions();
      if (current === request.current) {
        setSubscriptions(data);
        setStatus("ready");
      }
    } catch (error) {
      if (current === request.current) setStatus("error");
      throw error;
    }
  }, []);

  function retry() {
    setStatus("loading");
    void reload().catch(() => {});
  }

  async function refresh() {
    if (refreshPending.current || status === "loading") return;
    refreshPending.current = true;
    setRefreshing(true);
    try {
      await reload();
    } finally {
      refreshPending.current = false;
      setRefreshing(false);
    }
  }

  function deleteSubscription(id: string) {
    request.current++;
    removeSubscription(id);
    setSubscriptions((list) =>
      list.filter((subscription) => subscription.id !== id),
    );
  }

  function applySubscription(subscription: Subscription) {
    request.current++;
    setSubscriptions((list) =>
      list.some((item) => item.id === subscription.id)
        ? list.map((item) =>
            item.id === subscription.id ? subscription : item,
          )
        : [subscription, ...list],
    );
    setStatus("ready");
  }

  return (
    <SubscriptionsContext.Provider
      value={{
        subscriptions,
        status,
        refreshing,
        retry,
        reload,
        refresh,
        deleteSubscription,
        applySubscription,
      }}
    >
      {children}
    </SubscriptionsContext.Provider>
  );
}

export function useSubscriptions() {
  const context = useContext(SubscriptionsContext);
  if (!context)
    throw new Error(
      "useSubscriptions must be used within SubscriptionsProvider",
    );
  return context;
}

export function useReloadSubscriptionsOnFocus() {
  const { reload } = useSubscriptions();
  useFocusEffect(
    useCallback(() => {
      void reload().catch(() => {});
    }, [reload]),
  );
}
