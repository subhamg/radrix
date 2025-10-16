// Mock data for charts and visualizations

export const mockAlertsPerDay = [
  { date: "Oct 27", alerts: 4 },
  { date: "Oct 28", alerts: 7 },
  { date: "Oct 29", alerts: 3 },
  { date: "Oct 30", alerts: 8 },
  { date: "Oct 31", alerts: 5 },
  { date: "Nov 1", alerts: 6 },
  { date: "Nov 2", alerts: 9 },
  { date: "Today", alerts: 3 },
];

export const mockIssuesDistribution = [
  { name: "Critical", value: 5, color: "hsl(var(--destructive))" },
  { name: "High", value: 12, color: "hsl(var(--warning))" },
  { name: "Medium", value: 23, color: "#facc15" },
  { name: "Low", value: 35, color: "hsl(var(--success))" },
];

export const mockLatencyTrend = [
  { time: "00:00", latency: 145 },
  { time: "04:00", latency: 158 },
  { time: "08:00", latency: 172 },
  { time: "12:00", latency: 165 },
  { time: "16:00", latency: 189 },
  { time: "20:00", latency: 156 },
  { time: "Now", latency: 145 },
];
