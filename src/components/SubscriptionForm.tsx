import { router, Stack } from "expo-router";
import { useHeaderHeight } from "expo-router/react-navigation";
import { useRef, useState } from "react";
import type { TextInputInstance } from "react-native";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import FilterChip from "@/components/FilterChip";
import FormField from "@/components/FormField";
import { FontSize, Radius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import type { SubscriptionFormValues, SubscriptionInput } from "@/types";
import { toSubscriptionInput, validate } from "@/utils/subscription-form";

const accentColors = [
  { name: "Indigo", value: "#4F46E5" },
  { name: "Blue", value: "#0EA5E9" },
  { name: "Green", value: "#10B981" },
  { name: "Orange", value: "#F59E0B" },
  { name: "Pink", value: "#F43F5E" },
  { name: "Purple", value: "#9333EA" },
];

type SubscriptionFormProps = {
  initialValues: SubscriptionFormValues;
  submitLabel: string;
  onSubmit: (input: SubscriptionInput) => Promise<void>;
};

export default function SubscriptionForm({
  initialValues,
  submitLabel,
  onSubmit,
}: SubscriptionFormProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const [values, setValues] = useState(initialValues);
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string>();
  const pending = useRef(false);
  const dateRef = useRef<TextInputInstance>(null);
  const notesRef = useRef<TextInputInstance>(null);
  const priceRef = useRef<TextInputInstance>(null);
  const errors = validate(values);

  function set<K extends keyof SubscriptionFormValues>(
    key: K,
    value: SubscriptionFormValues[K],
  ) {
    setValues((previous) => ({ ...previous, [key]: value }));
  }

  function close() {
    if (pending.current) return;
    if (router.canGoBack()) router.back();
    else router.replace("/");
  }

  async function submit() {
    if (pending.current) return;
    setSubmitted(true);
    if (Object.keys(errors).length) return;

    pending.current = true;
    setSaving(true);
    setSaveError(undefined);
    try {
      await onSubmit(toSubscriptionInput(values));
      if (router.canGoBack()) router.back();
      else router.replace("/");
    } catch {
      setSaveError("Could not save this subscription. Please try again.");
    } finally {
      pending.current = false;
      setSaving(false);
    }
  }

  return (
    <>
      <Stack.Screen
        options={{
          gestureEnabled: !saving,
          headerLeft: () => (
            <Pressable
              accessibilityRole="button"
              disabled={saving}
              onPress={close}
              style={styles.cancel}
            >
              <Text
                style={{
                  color: theme.primary,
                  fontSize: FontSize.body,
                  opacity: saving ? 0.5 : 1,
                }}
              >
                Cancel
              </Text>
            </Pressable>
          ),
        }}
      />
      <KeyboardAvoidingView
        behavior="padding"
        keyboardVerticalOffset={headerHeight}
        style={[styles.screen, { backgroundColor: theme.background }]}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          contentContainerStyle={[
            styles.container,
            { paddingBottom: Spacing.lg + insets.bottom },
          ]}
        >
          <Text style={[styles.title, { color: theme.text }]}>
            {submitLabel === "Save subscription"
              ? "Add a subscription"
              : "Edit subscription"}
          </Text>
          <FormField
            label="Service name"
            placeholder="e.g. Spotify"
            value={values.service_name}
            onChangeText={(value) => set("service_name", value)}
            error={submitted ? errors.service_name : undefined}
            editable={!saving}
            keyboardType="default"
            autoCapitalize="words"
            returnKeyType="next"
            submitBehavior="submit"
            onSubmitEditing={() => dateRef.current?.focus()}
          />
          <View style={styles.field}>
            <Text style={[styles.label, { color: theme.text }]}>
              Accent color
            </Text>
            <View style={styles.choices}>
              {accentColors.map(({ name, value }) => (
                <Pressable
                  key={value}
                  accessibilityRole="button"
                  accessibilityLabel={`${name} background`}
                  accessibilityState={{
                    selected: values.accent_color === value,
                    disabled: saving,
                  }}
                  disabled={saving}
                  onPress={() => set("accent_color", value)}
                  style={({ pressed }) => [
                    styles.colorOption,
                    {
                      borderColor:
                        values.accent_color === value ? value : "transparent",
                      opacity: pressed || saving ? 0.6 : 1,
                    },
                  ]}
                >
                  <View
                    style={[styles.colorSwatch, { backgroundColor: value }]}
                  >
                    {values.accent_color === value ? (
                      <Text style={styles.colorCheck}>✓</Text>
                    ) : null}
                  </View>
                </Pressable>
              ))}
            </View>
          </View>
          <FormField
            ref={dateRef}
            label="Next renewal date"
            placeholder="YYYY-MM-DD"
            value={values.next_renewal_date}
            onChangeText={(value) => set("next_renewal_date", value)}
            error={submitted ? errors.next_renewal_date : undefined}
            editable={!saving}
            keyboardType="default"
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="next"
            submitBehavior="submit"
            onSubmitEditing={() =>
              (values.add_notes ? notesRef : priceRef).current?.focus()
            }
          />
          <Text style={[styles.hint, { color: theme.muted }]}>
            Use YYYY-MM-DD, for example 2027-01-12. Overdue renewals are
            allowed.
          </Text>
          <View style={styles.field}>
            <Text style={[styles.label, { color: theme.text }]}>
              Billing cycle
            </Text>
            <View
              pointerEvents={saving ? "none" : "auto"}
              style={styles.choices}
            >
              <FilterChip
                label="Monthly"
                selected={values.billing_cycle === "monthly"}
                onPress={() => set("billing_cycle", "monthly")}
              />
              <FilterChip
                label="Yearly"
                selected={values.billing_cycle === "yearly"}
                onPress={() => set("billing_cycle", "yearly")}
              />
            </View>
            {submitted && errors.billing_cycle ? (
              <Text
                accessibilityLiveRegion="polite"
                style={[styles.hint, { color: theme.danger }]}
              >
                {errors.billing_cycle}
              </Text>
            ) : null}
          </View>
          <View style={styles.switchRow}>
            <Text style={[styles.label, { color: theme.text }]}>Add notes</Text>
            <Switch
              accessibilityLabel="Add notes"
              value={values.add_notes}
              onValueChange={(value) => set("add_notes", value)}
              disabled={saving}
              trackColor={{ true: theme.primary }}
            />
          </View>
          {values.add_notes ? (
            <FormField
              ref={notesRef}
              label="Notes (optional)"
              placeholder="What is this subscription for?"
              value={values.notes}
              onChangeText={(value) => set("notes", value)}
              editable={!saving}
              keyboardType="default"
              autoCapitalize="sentences"
              returnKeyType="next"
              submitBehavior="submit"
              onSubmitEditing={() => priceRef.current?.focus()}
            />
          ) : null}
          <FormField
            ref={priceRef}
            label="Price (KM)"
            placeholder="e.g. 11,5"
            value={values.price}
            onChangeText={(value) => set("price", value)}
            error={submitted ? errors.price : undefined}
            editable={!saving}
            keyboardType="decimal-pad"
            autoCapitalize="none"
            returnKeyType="done"
            onSubmitEditing={submit}
          />
          {saveError ? (
            <Text accessibilityRole="alert" style={{ color: theme.danger }}>
              {saveError}
            </Text>
          ) : null}
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={saving ? "Saving subscription" : submitLabel}
            accessibilityState={{ disabled: saving, busy: saving }}
            disabled={saving}
            onPress={submit}
            style={({ pressed }) => [
              styles.save,
              {
                backgroundColor: theme.primary,
                opacity: pressed || saving ? 0.6 : 1,
              },
            ]}
          >
            {saving ? (
              <ActivityIndicator color={theme.onPrimary} />
            ) : (
              <Text style={[styles.label, { color: theme.onPrimary }]}>
                {submitLabel}
              </Text>
            )}
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  container: {
    width: "100%",
    maxWidth: 600,
    alignSelf: "center",
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  title: { fontSize: FontSize.hero, fontWeight: "bold" },
  label: { fontSize: FontSize.body, fontWeight: "600" },
  hint: { fontSize: FontSize.small },
  colorOption: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  colorSwatch: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
  },
  colorCheck: { color: "#FFFFFF", fontSize: 22, fontWeight: "bold" },
  field: { gap: Spacing.sm },
  choices: { flexDirection: "row", flexWrap: "wrap", gap: Spacing.sm },
  switchRow: {
    minHeight: 48,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: Spacing.md,
  },
  cancel: {
    minHeight: 44,
    justifyContent: "center",
    paddingHorizontal: Spacing.sm,
  },
  save: {
    minHeight: 48,
    padding: Spacing.md,
    borderRadius: Radius.md,
    alignItems: "center",
    justifyContent: "center",
  },
});
