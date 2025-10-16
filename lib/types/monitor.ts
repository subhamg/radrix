// Monitor type definitions

export interface Monitor {
  id: string;
  name: string;
  address: string;
  network: "ethereum" | "polygon" | "bsc" | "arbitrum" | "optimism";
  eventType: "transfer" | "approval" | "paused" | "withdraw" | "proposal" | "custom";
  threshold: string;
  interval: number; // seconds
  status: "active" | "paused";
  lastRun: string;
  latency: string;
  notifications: {
    email: boolean;
    slack: boolean;
    webhook: boolean;
  };
}

export const NETWORKS = [
  { value: "ethereum", label: "Ethereum" },
  { value: "polygon", label: "Polygon" },
  { value: "bsc", label: "Binance Smart Chain" },
  { value: "arbitrum", label: "Arbitrum" },
  { value: "optimism", label: "Optimism" },
] as const;

export const EVENT_TYPES = [
  { value: "transfer", label: "Transfer" },
  { value: "approval", label: "Approval" },
  { value: "paused", label: "Paused" },
  { value: "withdraw", label: "Withdraw" },
  { value: "proposal", label: "Proposal" },
  { value: "custom", label: "Custom Event" },
] as const;
