export type BillingCycle = "monthly" | "yearly";

export type SubscriptionInput = Pick<
  Subscription,
  "service_name" | "price" | "billing_cycle" | "next_renewal_date" | "notes" | "accent_color"
>;

export type SubscriptionFormValues = {
  service_name: string;
  price: string;
  billing_cycle: BillingCycle | "";
  next_renewal_date: string;
  accent_color: string;
  add_notes: boolean;
  notes: string;
};

export type Subscription = {
  id: string;
  user_id: string;
  service_name: string;
  price: number;
  billing_cycle: BillingCycle;
  next_renewal_date: string;
  accent_color: string;
  created_at: string;
  notes?: string;
};
