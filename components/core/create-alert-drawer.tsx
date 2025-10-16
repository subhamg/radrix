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
import { Plus } from "lucide-react";
import { AlertRule, SEVERITY_OPTIONS, CONDITION_TYPES } from "@/lib/types/alert";
import { toast } from "sonner";

interface CreateAlertDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (rule: Omit<AlertRule, "id">) => void;
}

export function CreateAlertDrawer({ open, onOpenChange, onSave }: CreateAlertDrawerProps) {
  const [name, setName] = useState("");
  const [severity, setSeverity] = useState<AlertRule["severity"]>("medium");
  const [conditionType, setConditionType] =
    useState<AlertRule["conditionType"]>("large-withdrawal");
  const [conditionThreshold, setConditionThreshold] = useState("");
  const [emailEnabled, setEmailEnabled] = useState(true);
  const [slackEnabled, setSlackEnabled] = useState(false);
  const [telegramEnabled, setTelegramEnabled] = useState(false);
  const [webhookEnabled, setWebhookEnabled] = useState(false);

  // Reset form when drawer opens
  useEffect(() => {
    if (open) {
      setName("");
      setSeverity("medium");
      setConditionType("large-withdrawal");
      setConditionThreshold("");
      setEmailEnabled(true);
      setSlackEnabled(false);
      setTelegramEnabled(false);
      setWebhookEnabled(false);
    }
  }, [open]);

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

    const ruleData: Omit<AlertRule, "id"> = {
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

    onSave(ruleData);
    toast.success("Alert rule created successfully!");
    onOpenChange(false);
  };

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Create Alert Rule</DrawerTitle>
          <DrawerDescription>
            Configure a new alert rule to monitor contract events
          </DrawerDescription>
        </DrawerHeader>

        <DrawerBody>
          <form onSubmit={handleSubmit} id="create-alert-form" className="space-y-4">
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

            {/* Summary Preview */}
            <Alert className="bg-muted/20">
              <AlertDescription className="text-sm">
                <strong>Preview:</strong> {getPreviewMessage()}
              </AlertDescription>
            </Alert>
          </form>
        </DrawerBody>

        <DrawerFooter>
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button type="submit" form="create-alert-form">
            <Plus className="h-4 w-4" />
            Create Rule
          </Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
