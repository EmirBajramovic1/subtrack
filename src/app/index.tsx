import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";

import { useSafeAreaInsets } from "react-native-safe-area-context";

import EmptyState from "@/components/EmptyState";
import SubscriptionCard from "@/components/SubscriptionCard";
import { FontSize, Radius, Spacing } from "@/constants/theme";
import { fetchSubscriptions } from "@/data/api";
import { useTheme } from "@/hooks/use-theme";
import type { Subscription } from "@/types";

export default function HomeScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [status, setStatus] = useState<"loading" | "error" | "ready">("loading");
  const [attempt, setAttempt] = useState(0);
  const [refreshing, setRefreshing] = useState(false);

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
    } catch {
      Alert.alert("Could not refresh subscriptions", "Please try again.");
    } finally {
      setRefreshing(false);
    }
  }

  const columns = width >= 900 ? 3 : width >= 600 ? 2 : 1;

  const contentWidth = Math.min(width, 1100) - 2 * Spacing.md;

  const cardWidth = (contentWidth - (columns - 1) * Spacing.md) / columns;

  const totalMonthly = subscriptions.reduce((total, subscription) => {
    const monthlyCost =
      subscription.billing_cycle === "monthly"
        ? subscription.price
        : subscription.price / 12;

    return total + monthlyCost;
  }, 0);

  const totalYearly = subscriptions.reduce((total, subscription) => {
    const yearlyCost =
      subscription.billing_cycle === "monthly"
        ? subscription.price * 12
        : subscription.price;

    return total + yearlyCost;
  }, 0);

  return (
    <FlatList
      key={columns}
      data={subscriptions}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={refresh}
          tintColor={theme.primary}
          colors={[theme.primary]}
          progressBackgroundColor={theme.card}
          progressViewOffset={Spacing.md}
        />
      }
      keyExtractor={(subscription) => subscription.id}
      numColumns={columns}
      columnWrapperStyle={columns > 1 ? { gap: Spacing.md } : undefined}
      renderItem={({ item }) => (
        <SubscriptionCard subscription={item} style={{ width: cardWidth }} />
      )}
      ItemSeparatorComponent={() => <View style={{ height: Spacing.md }} />}
      ListEmptyComponent={
        status === "loading" ? (
          <View style={styles.statusBox}>
            <ActivityIndicator size="large" color={theme.primary} />
          </View>
        ) : status === "error" ? (
          <View style={styles.statusBox}>
            <Text style={[styles.statusMessage, { color: theme.text }]}>
              Could not load subscriptions
            </Text>
            <Pressable
              accessibilityRole="button"
              onPress={retry}
              style={({ pressed }) => [
                styles.retryButton,
                { backgroundColor: theme.primary, opacity: pressed ? 0.6 : 1 },
              ]}
            >
              <Text style={[styles.retryLabel, { color: theme.onPrimary }]}>
                Try again
              </Text>
            </Pressable>
          </View>
        ) : (
          <EmptyState
            title="No subscriptions yet"
            message="Your subscriptions will appear here."
          />
        )
      }
      ListHeaderComponentStyle={{ marginBottom: Spacing.md }}
      style={{ backgroundColor: theme.background, marginTop: insets.top }}
      contentContainerStyle={[
        styles.container,
        {
          paddingTop: Spacing.md,
          paddingBottom: Spacing.md + insets.bottom,
        },
      ]}
      ListHeaderComponent={
        <View style={styles.listHeader}>
          <View style={styles.header}>
            <Text style={[styles.title, { color: theme.text }]}>SubTrack</Text>

            <Text style={[styles.subtitle, { color: theme.muted }]}>
              Manage your subscriptions
            </Text>
          </View>

          <View style={styles.summaryRow}>
            <View
              style={[
                styles.summaryBox,
                {
                  backgroundColor: theme.card,
                  borderColor: theme.border,
                },
              ]}
            >
              <Text style={[styles.summaryValue, { color: theme.text }]}>
                {subscriptions.length}
              </Text>
              <Text style={[styles.summaryLabel, { color: theme.muted }]}>
                Subscriptions
              </Text>
            </View>

            <View
              style={[
                styles.summaryBox,
                {
                  backgroundColor: theme.card,
                  borderColor: theme.border,
                },
              ]}
            >
              <Text style={[styles.summaryValue, { color: theme.text }]}>
                {totalMonthly.toFixed(2)}
              </Text>
              <Text style={[styles.summaryLabel, { color: theme.muted }]}>
                Monthly KM
              </Text>
            </View>

            <View
              style={[
                styles.summaryBox,
                {
                  backgroundColor: theme.card,
                  borderColor: theme.border,
                },
              ]}
            >
              <Text style={[styles.summaryValue, { color: theme.text }]}>
                {totalYearly.toFixed(2)}
              </Text>
              <Text style={[styles.summaryLabel, { color: theme.muted }]}>
                Yearly KM
              </Text>
            </View>
          </View>

          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            My Subscriptions
          </Text>
        </View>
      }
    />
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    maxWidth: 1100,
    alignSelf: "center",
    paddingHorizontal: Spacing.md,
    flexGrow: 1,
  },
  header: {
    marginBottom: Spacing.sm,
  },
  title: {
    fontSize: FontSize.hero,
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: FontSize.body,
    marginTop: Spacing.xs,
  },
  summaryRow: {
    flexDirection: "row",
    gap: Spacing.sm,
  },
  summaryBox: {
    flex: 1,
    minWidth: 0,
    borderWidth: 1,
    borderRadius: Radius.md,
    padding: Spacing.sm,
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.xs,
  },
  summaryValue: {
    fontSize: FontSize.title,
    fontWeight: "bold",
    textAlign: "center",
  },
  summaryLabel: {
    fontSize: FontSize.small,
    textAlign: "center",
  },
  sectionTitle: {
    fontSize: FontSize.title,
    fontWeight: "bold",
    marginTop: Spacing.sm,
  },
  listHeader: {
    gap: Spacing.md,
  },
  statusBox: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.md,
    padding: Spacing.lg,
  },
  statusMessage: {
    fontSize: FontSize.body,
    textAlign: "center",
  },
  retryButton: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.sm,
  },
  retryLabel: {
    fontSize: FontSize.body,
    fontWeight: "bold",
  },
});
