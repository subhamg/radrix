"use client";

import { useState } from "react";
import { PageHeader } from "@/components/core/page-header";
import { CreateAlertDialog } from "@/components/core/create-alert-dialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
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
import { Plus, Edit, Trash2 } from "lucide-react";
import { AlertRule, getSeverityVariant, formatConditionType } from "@/lib/types/alert";

// Initial mock alert rules with full type compliance
const initialAlertRules: AlertRule[] = [
  {
    id: "1",
    name: "Large Withdrawal Alert",
    severity: "critical",
    conditionType: "large-withdrawal",
    conditionThreshold: "Amount > 100 ETH",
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
    conditionThreshold: "Failed txs > 10 in 5min",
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
];

export default function AlertsPage() {
  // TODO: Replace mock state with backend API calls
  const [alertRules, setAlertRules] = useState<AlertRule[]>(initialAlertRules);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingRule, setEditingRule] = useState<AlertRule | null>(null);

  const handleCreateRule = () => {
    setEditingRule(null);
    setDialogOpen(true);
  };

  const handleEditRule = (rule: AlertRule) => {
    setEditingRule(rule);
    setDialogOpen(true);
  };

  const handleSaveRule = (ruleData: Omit<AlertRule, "id"> | AlertRule) => {
    if ("id" in ruleData) {
      // Update existing rule
      setAlertRules(alertRules.map((r) => (r.id === ruleData.id ? ruleData : r)));
    } else {
      // Create new rule
      const newRule: AlertRule = {
        ...ruleData,
        id: Date.now().toString(),
      };
      setAlertRules([...alertRules, newRule]);
    }
  };

  const handleToggleEnabled = (ruleId: string) => {
    setAlertRules(alertRules.map((r) => (r.id === ruleId ? { ...r, enabled: !r.enabled } : r)));
  };

  const handleDeleteRule = (ruleId: string) => {
    const rule = alertRules.find((r) => r.id === ruleId);
    if (rule && confirm(`Are you sure you want to delete "${rule.name}"?`)) {
      setAlertRules(alertRules.filter((r) => r.id !== ruleId));
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Alert Rules"
        description="Configure and manage automated alert notifications"
        actions={
          <Button size="sm" onClick={handleCreateRule}>
            <Plus className="h-4 w-4" />
            Create Rule
          </Button>
        }
      />

      {/* Alert Rules Table */}
      <Card className="shadow-soft">
        <CardHeader>
          <CardTitle>Active Alert Rules ({alertRules.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {alertRules.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <p>No alert rules yet. Click "Create Rule" to add one.</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Rule Name</TableHead>
                  <TableHead>Severity</TableHead>
                  <TableHead>Conditions</TableHead>
                  <TableHead>Enabled</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {alertRules.map((rule) => (
                  <TableRow key={rule.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium">{rule.name}</p>
                        <div className="flex gap-1 mt-1">
                          {rule.deliveryChannels.email && (
                            <Badge variant="outline" className="text-xs">
                              Email
                            </Badge>
                          )}
                          {rule.deliveryChannels.slack && (
                            <Badge variant="outline" className="text-xs">
                              Slack
                            </Badge>
                          )}
                          {rule.deliveryChannels.telegram && (
                            <Badge variant="outline" className="text-xs">
                              Telegram
                            </Badge>
                          )}
                          {rule.deliveryChannels.webhook && (
                            <Badge variant="outline" className="text-xs">
                              Webhook
                            </Badge>
                          )}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={getSeverityVariant(rule.severity)} className="capitalize">
                        {rule.severity}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="text-sm font-medium">
                          {formatConditionType(rule.conditionType)}
                        </p>
                        <p className="text-xs text-muted-foreground">{rule.conditionThreshold}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Switch
                        checked={rule.enabled}
                        onCheckedChange={() => handleToggleEnabled(rule.id)}
                      />
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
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
                          onClick={() => handleDeleteRule(rule.id)}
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

      {/* Alert Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Rules</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{alertRules.length}</p>
          </CardContent>
        </Card>
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Active Rules
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{alertRules.filter((r) => r.enabled).length}</p>
          </CardContent>
        </Card>
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Alerts (24h)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">7</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Alerts */}
      <Card className="shadow-soft">
        <CardHeader>
          <CardTitle>Recent Alerts</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 border border-border rounded-lg">
              <Badge variant="destructive">Critical</Badge>
              <div className="flex-1">
                <p className="font-medium text-sm">Large Withdrawal Detected</p>
                <p className="text-xs text-muted-foreground mt-1">
                  150 ETH withdrawal from TokenVault
                </p>
                <p className="text-xs text-muted-foreground mt-1">2 hours ago</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 border border-border rounded-lg">
              <Badge variant="warning">High</Badge>
              <div className="flex-1">
                <p className="font-medium text-sm">Transaction Failure Spike</p>
                <p className="text-xs text-muted-foreground mt-1">
                  15 failed transactions in 5 minutes
                </p>
                <p className="text-xs text-muted-foreground mt-1">5 hours ago</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 border border-border rounded-lg">
              <Badge variant="warning">Medium</Badge>
              <div className="flex-1">
                <p className="font-medium text-sm">Contract Paused</p>
                <p className="text-xs text-muted-foreground mt-1">
                  GovernanceModule contract was paused
                </p>
                <p className="text-xs text-muted-foreground mt-1">1 day ago</p>
              </div>
            </div>
          </div>
          <div className="mt-4 p-3 rounded-lg bg-muted/20 border border-dashed border-border text-center">
            <p className="text-sm text-muted-foreground">
              💡 <strong>TODO:</strong> In future, connect alerts to real monitoring backend for
              live updates
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Create/Edit Dialog */}
      <CreateAlertDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onSave={handleSaveRule}
        editingRule={editingRule}
      />
    </div>
  );
}
