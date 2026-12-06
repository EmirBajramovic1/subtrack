import { Link } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import EmptyState from "@/components/EmptyState";
import SubscriptionLoadState from "@/components/SubscriptionLoadState";
import { FontSize, Radius, Spacing } from "@/constants/theme";
import {
  useReloadSubscriptionsOnFocus,
  useSubscriptions,
} from "@/hooks/use-subscriptions";
import { useTheme } from "@/hooks/use-theme";
import type { Subscription } from "@/types";

function monthlyCost(subscription: Subscription) {
  return subscription.billing_cycle === "monthly"
    ? subscription.price
    : subscription.price / 12;
}

export default function StatisticsScreen() {
  useReloadSubscriptionsOnFocus();
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { subscriptions, status } = useSubscriptions();

  if (status !== "ready") return <SubscriptionLoadState />;

  const totalMonthly = subscriptions.reduce(
    (total, subscription) => total + monthlyCost(subscription),
    0,
  );
  const monthlyCount = subscriptions.filter(
    (subscription) => subscription.billing_cycle === "monthly",
  ).length;
  const highestCost = subscriptions.reduce<Subscription | undefined>(
    (highest, subscription) =>
      !highest || monthlyCost(subscription) > monthlyCost(highest)
        ? subscription
        : highest,
    undefined,
  );

  return (
    <ScrollView
      style={{ backgroundColor: theme.background }}
      contentContainerStyle={[
        styles.container,
        { paddingBottom: Spacing.lg + insets.bottom },
      ]}
    >
      <Text style={[styles.title, { color: theme.text }]}>Your spending</Text>
      <Text style={[styles.body, { color: theme.muted }]}>
        An overview of your demo subscriptions. Yearly plans are divided by 12
        when comparing monthly costs.
      </Text>
      <View style={styles.summaryRow}>
        {[
          { label: "Subscriptions", value: String(subscriptions.length) },
          { label: "Monthly KM", value: totalMonthly.toFixed(2) },
          { label: "Yearly KM", value: (totalMonthly * 12).toFixed(2) },
        ].map(({ label, value }) => (
          <View
            key={label}
            style={[
              styles.summaryBox,
              { backgroundColor: theme.card, borderColor: theme.border },
            ]}
          >
            <Text style={[styles.value, { color: theme.text }]}>{value}</Text>
            <Text style={[styles.label, { color: theme.muted }]}>{label}</Text>
          </View>
        ))}
      </View>
      <View
        style={[
          styles.card,
          { backgroundColor: theme.card, borderColor: theme.border },
        ]}
      >
        <Text style={[styles.heading, { color: theme.text }]}>
          Billing breakdown
        </Text>
        {[
          { label: "Monthly plans", count: monthlyCount },
          { label: "Yearly plans", count: subscriptions.length - monthlyCount },
        ].map(({ label, count }) => (
          <View key={label} style={styles.row}>
            <Text style={[styles.body, { color: theme.muted }]}>{label}</Text>
            <Text
              style={[styles.body, { color: theme.text, fontWeight: "bold" }]}
            >
              {count}
            </Text>
          </View>
        ))}
        <View
          style={[
            styles.row,
            {
              borderTopWidth: 1,
              borderTopColor: theme.border,
              paddingTop: Spacing.md,
            },
          ]}
        >
          <Text style={[styles.body, { color: theme.muted }]}>
            Average monthly cost
          </Text>
          <Text
            style={[styles.body, { color: theme.text, fontWeight: "bold" }]}
          >
            {(subscriptions.length
              ? totalMonthly / subscriptions.length
              : 0
            ).toFixed(2)}
            {" KM"}
          </Text>
        </View>
      </View>
      {highestCost ? (
        <View
          style={[
            styles.card,
            { backgroundColor: theme.card, borderColor: theme.border },
          ]}
        >
          <Text style={[styles.heading, { color: theme.text }]}>
            Highest monthly cost
          </Text>
          <Text style={[styles.title, { color: theme.text }]}>
            {highestCost.service_name}
          </Text>
          <Text style={[styles.body, { color: theme.muted }]}>
            {monthlyCost(highestCost).toFixed(2)} KM per month
          </Text>
          <Link
            href={{
              pathname: "/subscription/[id]",
              params: { id: highestCost.id },
            }}
            withAnchor
            style={[styles.link, { color: theme.primary }]}
          >
            View subscription
          </Link>
        </View>
      ) : (
        <EmptyState
          title="No spending yet"
          message="Your subscription statistics will appear here."
        />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    maxWidth: 700,
    alignSelf: "center",
    padding: Spacing.md,
    gap: Spacing.md,
  },
  title: { fontSize: FontSize.hero, fontWeight: "bold" },
  heading: { fontSize: FontSize.title, fontWeight: "bold" },
  body: { fontSize: FontSize.body, lineHeight: 24 },
  label: { fontSize: FontSize.small, lineHeight: 20 },
  value: { fontSize: FontSize.title, fontWeight: "bold", textAlign: "center" },
  summaryRow: { flexDirection: "row", flexWrap: "wrap", gap: Spacing.sm },
  summaryBox: {
    flex: 1,
    minWidth: 90,
    borderWidth: 1,
    borderRadius: Radius.md,
    padding: Spacing.sm,
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.xs,
  },
  card: {
    borderWidth: 1,
    borderRadius: Radius.md,
    padding: Spacing.md,
    gap: Spacing.md,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: Spacing.sm,
  },
  link: { fontSize: FontSize.body, minHeight: 44, paddingVertical: Spacing.sm },
});
