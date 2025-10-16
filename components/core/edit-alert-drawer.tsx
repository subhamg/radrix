"use client";

import { useState, useEffect } from "react";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerBody,
} from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Save, Trash2, Sparkles } from "lucide-react";
import { AlertRule, SEVERITY_OPTIONS, CONDITION_TYPES } from "@/lib/types/alert";
import { toast } from "sonner";

interface EditAlertDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  rule: AlertRule | null;
  onSave: (rule: AlertRule) => void;
  onDelete: (ruleId: string) => void;
}

export function EditAlertDrawer({
  open,
  onOpenChange,
  rule,
  onSave,
  onDelete,
}: EditAlertDrawerProps) {
  const [name, setName] = useState("");
  const [severity, setSeverity] = useState<AlertRule["severity"]>("medium");
  const [conditionType, setConditionType] =
    useState<AlertRule["conditionType"]>("large-withdrawal");
  const [conditionThreshold, setConditionThreshold] = useState("");
  const [emailEnabled, setEmailEnabled] = useState(true);
  const [slackEnabled, setSlackEnabled] = useState(false);
  const [telegramEnabled, setTelegramEnabled] = useState(false);
  const [webhookEnabled, setWebhookEnabled] = useState(false);

  // Update form when rule changes
  useEffect(() => {
    if (rule) {
      setName(rule.name);
      setSeverity(rule.severity);
      setConditionType(rule.conditionType);
      setConditionThreshold(rule.conditionThreshold);
      setEmailEnabled(rule.deliveryChannels.email);
      setSlackEnabled(rule.deliveryChannels.slack);
      setTelegramEnabled(rule.deliveryChannels.telegram);
      setWebhookEnabled(rule.deliveryChannels.webhook);
    }
  }, [rule]);

  if (!rule) return null;

  const getPlaceholder = () => {
    switch (conditionType) {
      case "large-withdrawal":
        return "e.g. > 100 ETH";
      case "failed-transactions":
        return "e.g. > 10 tx in 5min";
      case "contract-pause":
        return "Paused = true";
      case "custom":
        return "Enter custom condition";
      default:
        return "Enter threshold";
    }
  };

  const getPreviewMessage = () => {
    const conditionName =
      CONDITION_TYPES.find((t) => t.value === conditionType)?.label || conditionType;
    const thresholdText = conditionThreshold || "threshold not set";
    return `This rule triggers when ${conditionName} ${thresholdText} (Severity: ${severity.charAt(0).toUpperCase() + severity.slice(1)}).`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!emailEnabled && !slackEnabled && !telegramEnabled && !webhookEnabled) {
      toast.error("Please select at least one delivery channel");
      return;
    }

    const updatedRule: AlertRule = {
      ...rule,
      name,
      severity,
      conditionType,
      conditionThreshold,
      deliveryChannels: {
        email: emailEnabled,
        slack: slackEnabled,
        telegram: telegramEnabled,
        webhook: webhookEnabled,
      },
    };

    onSave(updatedRule);
    toast.success("Alert rule updated successfully!");
    onOpenChange(false);
  };

  const handleDelete = () => {
    if (confirm(`Are you sure you want to delete "${rule.name}"?`)) {
      onDelete(rule.id);
      toast.success("Alert rule deleted successfully!");
      onOpenChange(false);
    }
  };

  const handleAISuggest = () => {
    toast.info("AI suggestion feature coming soon!");
  };

  // Calculate dummy last triggered time
  const lastTriggeredHours = Math.floor(Math.random() * 72) + 1;

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Edit Alert Rule</DrawerTitle>
          <DrawerDescription>Update the alert rule configuration</DrawerDescription>
        </DrawerHeader>

        <DrawerBody>
          <form onSubmit={handleSubmit} id="edit-alert-form" className="space-y-4">
            {/* Last Triggered Info */}
            <div className="rounded-lg border border-border bg-muted/20 p-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Last Triggered:</span>
                <span className="font-medium">{lastTriggeredHours} hours ago</span>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-rule-name">
                Rule Name <span className="text-destructive">*</span>
              </Label>
              <Input
                id="edit-rule-name"
                placeholder="e.g. Large Withdrawal Alert"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="grid gap-4 grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="edit-severity">
                  Severity <span className="text-destructive">*</span>
                </Label>
                <Select
                  value={severity}
                  onValueChange={(value) => setSeverity(value as AlertRule["severity"])}
                >
                  <SelectTrigger id="edit-severity">
                    <SelectValue placeholder="Select severity" />
                  </SelectTrigger>
                  <SelectContent>
                    {SEVERITY_OPTIONS.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-condition-type">
                  Condition Type <span className="text-destructive">*</span>
                </Label>
                <Select
                  value={conditionType}
                  onValueChange={(value) => setConditionType(value as AlertRule["conditionType"])}
                >
                  <SelectTrigger id="edit-condition-type">
                    <SelectValue placeholder="Select condition type" />
                  </SelectTrigger>
                  <SelectContent>
                    {CONDITION_TYPES.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-threshold">
                Condition Threshold <span className="text-destructive">*</span>
              </Label>
              <Input
                id="edit-threshold"
                placeholder={getPlaceholder()}
                value={conditionThreshold}
                onChange={(e) => setConditionThreshold(e.target.value)}
                required
              />
              <p className="text-xs text-muted-foreground">
                Define when this alert should be triggered
              </p>
            </div>

            {/* AI Suggest Button */}
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleAISuggest}
              className="w-full"
            >
              <Sparkles className="h-4 w-4" />
              AI Suggest Improvement
            </Button>

            <div className="space-y-3">
              <Label>
                Delivery Channels <span className="text-destructive">*</span>
              </Label>
              <div className="space-y-2 pl-2">
                <Checkbox
                  id="edit-email-channel"
                  checked={emailEnabled}
                  onChange={(e) => setEmailEnabled(e.target.checked)}
                  label="Email notifications"
                />
                <Checkbox
                  id="edit-slack-channel"
                  checked={slackEnabled}
                  onChange={(e) => setSlackEnabled(e.target.checked)}
                  label="Slack notifications"
                />
                <Checkbox
                  id="edit-telegram-channel"
                  checked={telegramEnabled}
                  onChange={(e) => setTelegramEnabled(e.target.checked)}
                  label="Telegram notifications"
                />
                <Checkbox
                  id="edit-webhook-channel"
                  checked={webhookEnabled}
                  onChange={(e) => setWebhookEnabled(e.target.checked)}
                  label="Webhook notifications"
                />
              </div>
              <p className="text-xs text-muted-foreground">Select at least one delivery channel</p>
            </div>

            {/* Summary Preview */}
            <Alert className="bg-muted/20">
              <AlertDescription className="text-sm">
                <strong>Preview:</strong> {getPreviewMessage()}
              </AlertDescription>
            </Alert>
          </form>
        </DrawerBody>

        <DrawerFooter>
          <Button type="button" variant="destructive" onClick={handleDelete} className="mr-auto">
            <Trash2 className="h-4 w-4" />
            Delete Rule
          </Button>
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button type="submit" form="edit-alert-form">
            <Save className="h-4 w-4" />
            Save Changes
          </Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
