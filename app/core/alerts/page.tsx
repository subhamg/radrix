"use client";

import { useState } from "react";
import { PageHeader } from "@/components/core/page-header";
import { CreateAlertDrawer } from "@/components/core/create-alert-drawer";
import { EditAlertDrawer } from "@/components/core/edit-alert-drawer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Plus, Edit, Trash2, Mail, MessageSquare, Webhook, Bell } from "lucide-react";
import { AlertRule, getSeverityVariant, formatConditionType } from "@/lib/types/alert";

// Initial mock alert rules with full type compliance
const initialAlertRules: AlertRule[] = [
  {
    id: "1",
    name: "Large Withdrawal Alert",
    severity: "critical",
    conditionType: "large-withdrawal",
    conditionThreshold: "> 100 ETH",
    enabled: true,
    deliveryChannels: {
      email: true,
      slack: true,
      telegram: false,
      webhook: false,
    },
  },
  {
    id: "2",
    name: "Failed Transaction Spike",
    severity: "high",
    conditionType: "failed-transactions",
    conditionThreshold: "> 10 tx in 5min",
    enabled: true,
    deliveryChannels: {
      email: true,
      slack: false,
      telegram: false,
      webhook: true,
    },
  },
  {
    id: "3",
    name: "Contract Pause Event",
    severity: "medium",
    conditionType: "contract-pause",
    conditionThreshold: "Paused = true",
    enabled: false,
    deliveryChannels: {
      email: true,
      slack: false,
      telegram: false,
      webhook: false,
    },
  },
  {
    id: "4",
    name: "Low Gas Price Alert",
    severity: "low",
    conditionType: "custom",
    conditionThreshold: "< 20 Gwei",
    enabled: true,
    deliveryChannels: {
      email: false,
      slack: true,
      telegram: false,
      webhook: false,
    },
  },
];

// Dummy recent alerts
const recentAlerts = [
  {
    id: "1",
    severity: "critical" as const,
    message: "Large Withdrawal Detected",
    contract: "TokenVault (0x742d...)",
    details: "150 ETH withdrawal detected",
    timestamp: "2 hours ago",
  },
  {
    id: "2",
    severity: "high" as const,
    message: "Transaction Failure Spike",
    contract: "DeFiProtocol (0x8920...)",
    details: "15 failed transactions in 5 minutes",
    timestamp: "5 hours ago",
  },
  {
    id: "3",
    severity: "medium" as const,
    message: "Contract Paused",
    contract: "GovernanceModule (0x1f98...)",
    details: "Contract was paused by admin",
    timestamp: "1 day ago",
  },
  {
    id: "4",
    severity: "high" as const,
    message: "Unusual Activity Pattern",
    contract: "StakingPool (0x4f5e...)",
    details: "Abnormal transaction volume detected",
    timestamp: "1 day ago",
  },
  {
    id: "5",
    severity: "low" as const,
    message: "Low Gas Price",
    contract: "Network-wide",
    details: "Gas price below 20 Gwei",
    timestamp: "2 days ago",
  },
];

export default function AlertsPage() {
  const [alertRules, setAlertRules] = useState<AlertRule[]>(initialAlertRules);
  const [createDrawerOpen, setCreateDrawerOpen] = useState(false);
  const [editDrawerOpen, setEditDrawerOpen] = useState(false);
  const [editingRule, setEditingRule] = useState<AlertRule | null>(null);
  const [severityFilter, setSeverityFilter] = useState<string>("all");

  const handleCreateRule = () => {
    setCreateDrawerOpen(true);
  };

  const handleEditRule = (rule: AlertRule) => {
    setEditingRule(rule);
    setEditDrawerOpen(true);
  };

  const handleSaveNewRule = (ruleData: Omit<AlertRule, "id">) => {
    const newRule: AlertRule = {
      ...ruleData,
      id: Date.now().toString(),
    };
    setAlertRules([...alertRules, newRule]);
  };

  const handleSaveEditedRule = (updatedRule: AlertRule) => {
    setAlertRules(alertRules.map((r) => (r.id === updatedRule.id ? updatedRule : r)));
  };

  const handleToggleEnabled = (ruleId: string) => {
    setAlertRules(alertRules.map((r) => (r.id === ruleId ? { ...r, enabled: !r.enabled } : r)));
  };

  const handleDeleteRule = (ruleId: string) => {
    setAlertRules(alertRules.filter((r) => r.id !== ruleId));
  };

  // Filter rules by severity
  const filteredRules =
    severityFilter === "all" ? alertRules : alertRules.filter((r) => r.severity === severityFilter);

  // Calculate stats
  const activeRules = alertRules.filter((r) => r.enabled).length;
  const alerts24h = 7; // Dummy data
  const mostTriggeredRule = "Large Withdrawal Alert"; // Dummy data

  return (
    <div className="space-y-6">
      <PageHeader
        title="Alert Rules"
        description="Define rules to automatically detect risky on-chain events."
        actions={
          <Button size="sm" onClick={handleCreateRule}>
            <Plus className="h-4 w-4" />
            Create Rule
          </Button>
        }
      />

      {/* Summary Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="shadow-soft">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Rules</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{alertRules.length}</p>
          </CardContent>
        </Card>
        <Card className="shadow-soft">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Active Rules
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-success">{activeRules}</p>
          </CardContent>
        </Card>
        <Card className="shadow-soft">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Alerts (24h)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{alerts24h}</p>
          </CardContent>
        </Card>
        <Card className="shadow-soft">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Most Triggered
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-base font-semibold truncate">{mostTriggeredRule}</p>
          </CardContent>
        </Card>
      </div>

      {/* Alert Rules Table */}
      <Card className="shadow-soft">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Alert Rules ({filteredRules.length})</CardTitle>
            {/* Severity Filter Tabs */}
            <Tabs value={severityFilter} onValueChange={setSeverityFilter}>
              <TabsList>
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="critical">Critical</TabsTrigger>
                <TabsTrigger value="high">High</TabsTrigger>
                <TabsTrigger value="medium">Medium</TabsTrigger>
                <TabsTrigger value="low">Low</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </CardHeader>
        <CardContent>
          {filteredRules.length === 0 ? (
            <div className="text-center py-12 space-y-4">
              <Bell className="h-12 w-12 mx-auto text-muted-foreground opacity-50" />
              <div>
                <p className="text-lg font-medium">No alerts created yet.</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Create your first alert rule to start monitoring.
                </p>
              </div>
              <Button onClick={handleCreateRule}>
                <Plus className="h-4 w-4" />
                Create Rule
              </Button>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Rule Name</TableHead>
                  <TableHead>Severity</TableHead>
                  <TableHead>Condition Type</TableHead>
                  <TableHead>Threshold</TableHead>
                  <TableHead>Delivery Channels</TableHead>
                  <TableHead>Enabled</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRules.map((rule) => (
                  <TableRow key={rule.id}>
                    <TableCell>
                      <p className="font-medium">{rule.name}</p>
                    </TableCell>
                    <TableCell>
                      <Badge variant={getSeverityVariant(rule.severity)} className="capitalize">
                        {rule.severity}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <p className="text-sm">{formatConditionType(rule.conditionType)}</p>
                    </TableCell>
                    <TableCell>
                      <p className="text-sm font-mono text-muted-foreground">
                        {rule.conditionThreshold}
                      </p>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        {rule.deliveryChannels.email && (
                          <span title="Email">
                            <Mail className="h-4 w-4 text-muted-foreground" />
                          </span>
                        )}
                        {rule.deliveryChannels.slack && (
                          <span title="Slack">
                            <MessageSquare className="h-4 w-4 text-muted-foreground" />
                          </span>
                        )}
                        {rule.deliveryChannels.telegram && (
                          <span title="Telegram">
                            <MessageSquare className="h-4 w-4 text-muted-foreground" />
                          </span>
                        )}
                        {rule.deliveryChannels.webhook && (
                          <span title="Webhook">
                            <Webhook className="h-4 w-4 text-muted-foreground" />
                          </span>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Switch
                        checked={rule.enabled}
                        onCheckedChange={() => handleToggleEnabled(rule.id)}
                      />
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleEditRule(rule)}
                          title="Edit rule"
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => {
                            if (confirm(`Delete "${rule.name}"?`)) {
                              handleDeleteRule(rule.id);
                            }
                          }}
                          title="Delete rule"
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* Recent Alerts */}
      <Card className="shadow-soft">
        <CardHeader>
          <CardTitle>Recent Alerts</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentAlerts.map((alert) => (
              <div
                key={alert.id}
                className="flex items-start gap-3 p-3 border border-border rounded-lg hover:bg-muted/20 transition-colors"
              >
                <Badge variant={getSeverityVariant(alert.severity)} className="capitalize mt-0.5">
                  {alert.severity}
                </Badge>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm">{alert.message}</p>
                  <p className="text-xs text-muted-foreground mt-1">{alert.details}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-xs text-muted-foreground">{alert.contract}</span>
                    <span className="text-xs text-muted-foreground">•</span>
                    <span className="text-xs text-muted-foreground">{alert.timestamp}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Drawers */}
      <CreateAlertDrawer
        open={createDrawerOpen}
        onOpenChange={setCreateDrawerOpen}
        onSave={handleSaveNewRule}
      />

      <EditAlertDrawer
        open={editDrawerOpen}
        onOpenChange={setEditDrawerOpen}
        rule={editingRule}
        onSave={handleSaveEditedRule}
        onDelete={handleDeleteRule}
      />
    </div>
  );
}
