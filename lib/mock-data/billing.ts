// Mock billing and subscription data

export interface Plan {
  id: string;
  name: string;
  price: number;
  interval: "month" | "year";
  features: string[];
  highlighted?: boolean;
}

export const mockPlans: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    price: 0,
    interval: "month",
    features: [
      "Up to 5 contracts",
      "Basic security audits",
      "Community support",
      "7-day audit history",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    price: 99,
    interval: "month",
    features: [
      "Unlimited contracts",
      "Advanced security audits",
      "Priority support",
      "90-day audit history",
      "Real-time monitoring",
      "Custom alerts",
      "API access",
    ],
    highlighted: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: 499,
    interval: "month",
    features: [
      "Everything in Pro",
      "Dedicated support",
      "Unlimited audit history",
      "Custom integrations",
      "SLA guarantee",
      "On-premise deployment",
      "Advanced analytics",
    ],
  },
];

export const mockCurrentPlan = "pro";
