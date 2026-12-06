import type {
  Subscription,
  SubscriptionFormValues,
  SubscriptionInput,
} from "@/types";

export const emptySubscriptionValues: SubscriptionFormValues = {
  service_name: "",
  price: "",
  billing_cycle: "",
  next_renewal_date: "",
  accent_color: "#4F46E5",
  add_notes: false,
  notes: "",
};

function containsOnlyDigits(text: string) {
  if (text.length === 0) return false;

  for (const character of text) {
    if (character < "0" || character > "9") return false;
  }

  return true;
}

function isValidPrice(price: string) {
  const parts = price.split(".");
  const wholePart = parts[0];
  const decimalPart = parts[1];

  if (parts.length > 2) return false;
  if (!containsOnlyDigits(wholePart)) return false;

  if (decimalPart !== undefined) {
    if (!containsOnlyDigits(decimalPart)) return false;
    if (decimalPart.length > 2) return false;
  }

  const amount = Number(price);
  return Number.isFinite(amount) && amount > 0;
}

function isValidDate(date: string) {
  const parts = date.split("-");
  if (parts.length !== 3) return false;

  const year = parts[0];
  const month = parts[1];
  const day = parts[2];

  if (year.length !== 4 || month.length !== 2 || day.length !== 2) return false;
  if (!containsOnlyDigits(year)) return false;
  if (!containsOnlyDigits(month)) return false;
  if (!containsOnlyDigits(day)) return false;
  if (Number(year) === 0) return false;

  const parsedDate = new Date(`${date}T00:00:00Z`);
  if (!Number.isFinite(parsedDate.getTime())) return false;

  const sameYear = parsedDate.getUTCFullYear() === Number(year);
  const sameMonth = parsedDate.getUTCMonth() + 1 === Number(month);
  const sameDay = parsedDate.getUTCDate() === Number(day);

  return sameYear && sameMonth && sameDay;
}

export function validate(values: SubscriptionFormValues) {
  const errors: Partial<Record<keyof SubscriptionFormValues, string>> = {};

  if (!values.service_name.trim()) {
    errors.service_name = "Enter a service name.";
  }

  const price = values.price.trim().replace(",", ".");
  if (!price) {
    errors.price = "Enter a price in KM.";
  } else if (!isValidPrice(price)) {
    errors.price =
      "Enter a price greater than 0 with up to two decimal places.";
  }

  if (values.billing_cycle !== "monthly" && values.billing_cycle !== "yearly") {
    errors.billing_cycle = "Choose monthly or yearly billing.";
  }

  const date = values.next_renewal_date.trim();
  if (!date) {
    errors.next_renewal_date = "Enter the next renewal date.";
  } else if (!isValidDate(date)) {
    errors.next_renewal_date = "Enter a real date in YYYY-MM-DD format.";
  }

  return errors;
}

export function toSubscriptionInput(
  values: SubscriptionFormValues,
): SubscriptionInput {
  if (values.billing_cycle !== "monthly" && values.billing_cycle !== "yearly") {
    throw new Error("Choose a billing cycle.");
  }

  return {
    accent_color: values.accent_color,
    service_name: values.service_name.trim(),
    price: Number(values.price.trim().replace(",", ".")),
    billing_cycle: values.billing_cycle,
    next_renewal_date: values.next_renewal_date.trim(),
    notes: values.add_notes ? values.notes.trim() || undefined : undefined,
  };
}

export function toFormValues(
  subscription: Subscription,
): SubscriptionFormValues {
  return {
    accent_color: subscription.accent_color,
    service_name: subscription.service_name,
    price: String(subscription.price),
    billing_cycle: subscription.billing_cycle,
    next_renewal_date: subscription.next_renewal_date,
    add_notes: Boolean(subscription.notes),
    notes: subscription.notes ?? "",
  };
}
