// Mock data for dashboard components
export const mockStats = [
  {
    id: "1",
    title: "Total Contracts",
    value: "247",
    change: "+12.5%",
    trend: "up" as const,
  },
  {
    id: "2",
    title: "Active Monitors",
    value: "18",
    change: "+3.2%",
    trend: "up" as const,
  },
  {
    id: "3",
    title: "Critical Alerts",
    value: "3",
    change: "-8.1%",
    trend: "down" as const,
  },
  {
    id: "4",
    title: "Security Score",
    value: "94.2",
    change: "+2.3%",
    trend: "up" as const,
  },
];

export const mockAuditLogs = [
  {
    id: "1",
    timestamp: "2025-10-03T14:32:00Z",
    contract: "TokenVault",
    event: "Deposit",
    severity: "info",
    status: "completed",
  },
  {
    id: "2",
    timestamp: "2025-10-03T14:28:00Z",
    contract: "GovernanceModule",
    event: "ProposalCreated",
    severity: "info",
    status: "completed",
  },
  {
    id: "3",
    timestamp: "2025-10-03T14:15:00Z",
    contract: "LiquidityPool",
    event: "SuspiciousWithdrawal",
    severity: "high",
    status: "flagged",
  },
];

export const mockMonitors = [
  {
    id: "1",
    name: "Token Balance Monitor",
    status: "active",
    lastRun: "2 minutes ago",
    latency: "145ms",
  },
  {
    id: "2",
    name: "Governance Vote Tracker",
    status: "active",
    lastRun: "5 minutes ago",
    latency: "223ms",
  },
  {
    id: "3",
    name: "Treasury Balance Check",
    status: "paused",
    lastRun: "1 hour ago",
    latency: "189ms",
  },
];

export const mockAlertRules = [
  {
    id: "1",
    name: "Large Withdrawal Alert",
    severity: "critical",
    conditions: "Amount > 100 ETH",
    enabled: true,
  },
  {
    id: "2",
    name: "Failed Transaction Spike",
    severity: "high",
    conditions: "Failed txs > 10 in 5min",
    enabled: true,
  },
  {
    id: "3",
    name: "Contract Pause Event",
    severity: "medium",
    conditions: "Paused = true",
    enabled: false,
  },
];

// Mock audit data
export const mockPastAudits = [
  {
    id: "1",
    date: "2025-10-02T10:30:00Z",
    contractName: "TokenVault",
    contractAddress: "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb",
    network: "Ethereum",
    riskScore: 23,
    status: "completed",
  },
  {
    id: "2",
    date: "2025-10-01T15:45:00Z",
    contractName: "LiquidityPool",
    contractAddress: "0x89205A3A3b2A69De6Dbf7f01ED13B2108B2c43e7",
    network: "Polygon",
    riskScore: 67,
    status: "completed",
  },
  {
    id: "3",
    date: "2025-09-30T09:15:00Z",
    contractName: "GovernanceModule",
    contractAddress: "0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984",
    network: "BSC",
    riskScore: 45,
    status: "completed",
  },
  {
    id: "4",
    date: "2025-09-29T14:20:00Z",
    contractName: "StakingContract",
    contractAddress: "0x5A98FcBEA516Cf06857215779Fd812CA3beF1B32",
    network: "Ethereum",
    riskScore: 12,
    status: "in-progress",
  },
];

// Mock audit report result
export const mockAuditReport = {
  contractAddress: "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb",
  network: "Ethereum",
  timestamp: new Date().toISOString(),
  riskScore: 34,
  totalIssues: 8,
  issues: {
    critical: [
      {
        id: "c1",
        title: "Reentrancy Vulnerability",
        description:
          "The withdraw function is vulnerable to reentrancy attacks. An external call is made before updating the user's balance.",
        line: 142,
        recommendation:
          "Use the Checks-Effects-Interactions pattern. Update balances before making external calls, or implement a reentrancy guard.",
      },
    ],
    high: [
      {
        id: "h1",
        title: "Unchecked External Call",
        description:
          "Return value of external call is not checked, which may lead to silent failures.",
        line: 89,
        recommendation: "Always check return values of external calls or use SafeERC20 library.",
      },
      {
        id: "h2",
        title: "Integer Overflow Risk",
        description: "Arithmetic operations without SafeMath could overflow in Solidity <0.8.0.",
        line: 156,
        recommendation: "Use SafeMath library or upgrade to Solidity 0.8.0+.",
      },
    ],
    medium: [
      {
        id: "m1",
        title: "Missing Event Emission",
        description: "Critical state changes are not emitting events for off-chain monitoring.",
        line: 203,
        recommendation: "Emit events for all state-changing operations.",
      },
      {
        id: "m2",
        title: "Centralization Risk",
        description: "Owner has excessive privileges without timelock or multisig protection.",
        line: 45,
        recommendation: "Implement timelock contract or require multisig for critical operations.",
      },
    ],
    low: [
      {
        id: "l1",
        title: "Missing Input Validation",
        description: "Function parameters are not validated for zero addresses.",
        line: 78,
        recommendation: "Add require statements to validate input parameters.",
      },
      {
        id: "l2",
        title: "Gas Optimization Opportunity",
        description: "Using uint256 for loop counters when uint8 would suffice.",
        line: 120,
        recommendation: "Use appropriate data types to optimize gas costs.",
      },
      {
        id: "l3",
        title: "Outdated Compiler Version",
        description: "Using an older Solidity compiler that may have known issues.",
        line: 1,
        recommendation: "Update to latest stable Solidity version (0.8.20+).",
      },
    ],
  },
  gasOptimization: {
    score: 72,
    suggestions: [
      "Cache storage variables in memory when used multiple times",
      "Use calldata instead of memory for external function parameters",
      "Pack structs to reduce storage slots",
    ],
  },
  bestPractices: {
    score: 68,
    findings: [
      "Consider implementing access control with OpenZeppelin's AccessControl",
      "Add comprehensive natspec documentation",
      "Implement circuit breakers for emergency situations",
    ],
  },
};
