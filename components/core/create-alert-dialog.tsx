"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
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
import { Plus, Save } from "lucide-react";
import { AlertRule, SEVERITY_OPTIONS, CONDITION_TYPES } from "@/lib/types/alert";

interface CreateAlertDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (rule: Omit<AlertRule, "id"> | AlertRule) => void;
  editingRule?: AlertRule | null;
}

export function CreateAlertDialog({
  open,
  onOpenChange,
  onSave,
  editingRule,
}: CreateAlertDialogProps) {
  const [name, setName] = useState("");
  const [severity, setSeverity] = useState<AlertRule["severity"]>("medium");
  const [conditionType, setConditionType] =
    useState<AlertRule["conditionType"]>("large-withdrawal");
  const [conditionThreshold, setConditionThreshold] = useState("");
  const [emailEnabled, setEmailEnabled] = useState(true);
  const [slackEnabled, setSlackEnabled] = useState(false);
  const [telegramEnabled, setTelegramEnabled] = useState(false);
  const [webhookEnabled, setWebhookEnabled] = useState(false);

  // Populate form when editing
  useEffect(() => {
    if (editingRule) {
      setName(editingRule.name);
      setSeverity(editingRule.severity);
      setConditionType(editingRule.conditionType);
      setConditionThreshold(editingRule.conditionThreshold);
      setEmailEnabled(editingRule.deliveryChannels.email);
      setSlackEnabled(editingRule.deliveryChannels.slack);
      setTelegramEnabled(editingRule.deliveryChannels.telegram);
      setWebhookEnabled(editingRule.deliveryChannels.webhook);
    } else {
      // Reset form for new rule
      setName("");
      setSeverity("medium");
      setConditionType("large-withdrawal");
      setConditionThreshold("");
      setEmailEnabled(true);
      setSlackEnabled(false);
      setTelegramEnabled(false);
      setWebhookEnabled(false);
    }
  }, [editingRule, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const ruleData = {
      name,
      severity,
      conditionType,
      conditionThreshold,
      enabled: true,
      deliveryChannels: {
        email: emailEnabled,
        slack: slackEnabled,
        telegram: telegramEnabled,
        webhook: webhookEnabled,
      },
    };

    if (editingRule) {
      // Update existing rule
      onSave({ ...ruleData, id: editingRule.id, enabled: editingRule.enabled });
    } else {
      // Create new rule
      onSave(ruleData);
    }

    onOpenChange(false);
  };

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

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>{editingRule ? "Edit Alert Rule" : "Create Alert Rule"}</DialogTitle>
          <DialogDescription>
            {editingRule
              ? "Update the alert rule configuration"
              : "Configure a new alert rule to monitor contract events"}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="rule-name">
              Rule Name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="rule-name"
              placeholder="e.g. Large Withdrawal Alert"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="grid gap-4 grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="severity">
                Severity <span className="text-destructive">*</span>
              </Label>
              <Select
                value={severity}
                onValueChange={(value) => setSeverity(value as AlertRule["severity"])}
              >
                <SelectTrigger id="severity">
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
              <Label htmlFor="condition-type">
                Condition Type <span className="text-destructive">*</span>
              </Label>
              <Select
                value={conditionType}
                onValueChange={(value) => setConditionType(value as AlertRule["conditionType"])}
              >
                <SelectTrigger id="condition-type">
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
            <Label htmlFor="threshold">
              Condition Threshold <span className="text-destructive">*</span>
            </Label>
            <Input
              id="threshold"
              placeholder={getPlaceholder()}
              value={conditionThreshold}
              onChange={(e) => setConditionThreshold(e.target.value)}
              required
            />
            <p className="text-xs text-muted-foreground">
              Define when this alert should be triggered
            </p>
          </div>

          <div className="space-y-3">
            <Label>
              Delivery Channels <span className="text-destructive">*</span>
            </Label>
            <div className="space-y-2 pl-2">
              <Checkbox
                id="email-channel"
                checked={emailEnabled}
                onChange={(e) => setEmailEnabled(e.target.checked)}
                label="Email notifications"
              />
              <Checkbox
                id="slack-channel"
                checked={slackEnabled}
                onChange={(e) => setSlackEnabled(e.target.checked)}
                label="Slack notifications"
              />
              <Checkbox
                id="telegram-channel"
                checked={telegramEnabled}
                onChange={(e) => setTelegramEnabled(e.target.checked)}
                label="Telegram notifications"
              />
              <Checkbox
                id="webhook-channel"
                checked={webhookEnabled}
                onChange={(e) => setWebhookEnabled(e.target.checked)}
                label="Webhook notifications"
              />
            </div>
            <p className="text-xs text-muted-foreground">Select at least one delivery channel</p>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">
              {editingRule ? (
                <>
                  <Save className="h-4 w-4" />
                  Save Changes
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4" />
                  Create Rule
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
