// Alert Rule type definitions

export interface AlertRule {
  id: string;
  name: string;
  severity: "critical" | "high" | "medium" | "low";
  conditionType: "large-withdrawal" | "failed-transactions" | "contract-pause" | "custom";
  conditionThreshold: string;
  enabled: boolean;
  deliveryChannels: {
    email: boolean;
    slack: boolean;
    telegram: boolean;
    webhook: boolean;
  };
}

export const SEVERITY_OPTIONS = [
  { value: "critical", label: "Critical" },
  { value: "high", label: "High" },
  { value: "medium", label: "Medium" },
  { value: "low", label: "Low" },
] as const;

export const CONDITION_TYPES = [
  { value: "large-withdrawal", label: "Large Withdrawal" },
  { value: "failed-transactions", label: "Failed Transactions" },
  { value: "contract-pause", label: "Contract Pause" },
  { value: "custom", label: "Custom Condition" },
] as const;

// Helper to get severity badge variant
export function getSeverityVariant(severity: AlertRule["severity"]) {
  switch (severity) {
    case "critical":
      return "destructive" as const;
    case "high":
      return "warning" as const;
    case "medium":
      return "warning" as const;
    case "low":
      return "secondary" as const;
  }
}

// Helper to format condition type for display
export function formatConditionType(type: AlertRule["conditionType"]): string {
  return CONDITION_TYPES.find((c) => c.value === type)?.label || type;
}
