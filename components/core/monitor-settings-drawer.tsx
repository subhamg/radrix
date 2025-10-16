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
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { MultiSelect, Option } from "@/components/ui/multi-select";
import { CreateAlertDialog } from "@/components/core/create-alert-dialog";
import { Save, Trash2 } from "lucide-react";
import { Monitor } from "@/lib/types/monitor";
import { toast } from "sonner";

interface MonitorSettingsDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  monitor: Monitor | null;
  onSave: (monitor: Monitor) => void;
  onDelete: (monitorId: string) => void;
}

// Dummy alert rules
const DEFAULT_ALERT_RULES: Option[] = [
  { value: "large-withdrawal", label: "Large Withdrawal Alert" },
  { value: "failed-tx-spike", label: "Failed Transaction Spike" },
  { value: "contract-pause", label: "Contract Pause Event" },
];

export function MonitorSettingsDrawer({
  open,
  onOpenChange,
  monitor,
  onSave,
  onDelete,
}: MonitorSettingsDrawerProps) {
  const [name, setName] = useState("");
  const [threshold, setThreshold] = useState("");
  const [interval, setInterval] = useState("");
  const [status, setStatus] = useState<"active" | "paused">("active");
  const [emailNotif, setEmailNotif] = useState(false);
  const [slackNotif, setSlackNotif] = useState(false);
  const [webhookNotif, setWebhookNotif] = useState(false);
  const [selectedAlertRules, setSelectedAlertRules] = useState<string[]>([]);
  const [createAlertDialogOpen, setCreateAlertDialogOpen] = useState(false);

  // Update form when monitor changes
  useEffect(() => {
    if (monitor) {
      setName(monitor.name);
      setThreshold(monitor.threshold);
      setInterval(monitor.interval.toString());
      setStatus(monitor.status);
      setEmailNotif(monitor.notifications.email);
      setSlackNotif(monitor.notifications.slack);
      setWebhookNotif(monitor.notifications.webhook);
      // Pre-select some dummy rules for demo
      setSelectedAlertRules(["large-withdrawal"]);
    }
  }, [monitor]);

  if (!monitor) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const updatedMonitor: Monitor = {
      ...monitor,
      name,
      threshold,
      interval: parseInt(interval),
      status,
      notifications: {
        email: emailNotif,
        slack: slackNotif,
        webhook: webhookNotif,
      },
    };

    onSave(updatedMonitor);
    toast.success("Monitor updated successfully!");
    onOpenChange(false);
  };

  const handleDelete = () => {
    if (confirm(`Are you sure you want to delete "${monitor.name}"?`)) {
      onDelete(monitor.id);
      toast.success("Monitor deleted successfully!");
      onOpenChange(false);
    }
  };

  const handleCreateAlertRule = () => {
    toast.success("Alert rule created successfully!");
    setCreateAlertDialogOpen(false);
  };

  return (
    <>
      <Drawer open={open} onOpenChange={onOpenChange}>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Monitor Settings</DrawerTitle>
            <DrawerDescription>
              Update monitor configuration, notifications, and alert rules
            </DrawerDescription>
          </DrawerHeader>

          <DrawerBody>
            <form onSubmit={handleSubmit} id="edit-monitor-form" className="space-y-4">
              {/* Editable Fields */}
              <div className="space-y-2">
                <Label htmlFor="edit-name">Monitor Name</Label>
                <Input
                  id="edit-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-threshold">Threshold</Label>
                <Input
                  id="edit-threshold"
                  placeholder="e.g. > 100 ETH"
                  value={threshold}
                  onChange={(e) => setThreshold(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-interval">Check Interval (seconds)</Label>
                <Input
                  id="edit-interval"
                  type="number"
                  value={interval}
                  onChange={(e) => setInterval(e.target.value)}
                  min="60"
                  required
                />
              </div>

              {/* Status Toggle */}
              <div className="flex items-center justify-between rounded-lg border border-border p-3">
                <div className="space-y-0.5">
                  <Label>Monitor Status</Label>
                  <p className="text-sm text-muted-foreground">
                    {status === "active" ? "Currently active" : "Currently paused"}
                  </p>
                </div>
                <Switch
                  checked={status === "active"}
                  onCheckedChange={(checked) => setStatus(checked ? "active" : "paused")}
                />
              </div>

              {/* Alert Rules */}
              <div className="space-y-2">
                <Label htmlFor="edit-alert-rules">Attached Alert Rules</Label>
                <MultiSelect
                  options={DEFAULT_ALERT_RULES}
                  selected={selectedAlertRules}
                  onChange={setSelectedAlertRules}
                  placeholder="Choose alert rules..."
                  className="w-full"
                />
                <button
                  type="button"
                  onClick={() => setCreateAlertDialogOpen(true)}
                  className="text-sm text-primary hover:underline"
                >
                  + Create New Rule
                </button>
              </div>

              {/* Notifications */}
              <div className="space-y-3">
                <Label>Notifications</Label>
                <div className="space-y-2 pl-2">
                  <Checkbox
                    id="email-notif"
                    checked={emailNotif}
                    onChange={(e) => setEmailNotif(e.target.checked)}
                    label="Email notifications"
                  />
                  <Checkbox
                    id="slack-notif"
                    checked={slackNotif}
                    onChange={(e) => setSlackNotif(e.target.checked)}
                    label="Slack notifications"
                  />
                  <Checkbox
                    id="webhook-notif"
                    checked={webhookNotif}
                    onChange={(e) => setWebhookNotif(e.target.checked)}
                    label="Webhook notifications"
                  />
                </div>
              </div>

              {/* Read-only Info */}
              <div className="rounded-lg border border-border bg-muted/20 p-3 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Last Run:</span>
                  <span className="font-medium">{monitor.lastRun}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Latency:</span>
                  <Badge variant="outline" className="font-mono text-xs">
                    {monitor.latency}
                  </Badge>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Contract:</span>
                  <code className="text-xs">{monitor.address.slice(0, 10)}...</code>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Network:</span>
                  <Badge variant="outline" className="capitalize">
                    {monitor.network}
                  </Badge>
                </div>

                {/* Performance Sparkline */}
                <div className="pt-2 border-t border-border/50">
                  <p className="text-xs text-muted-foreground mb-2">Performance (Last 24h)</p>
                  <div className="h-12 w-full bg-muted/40 rounded flex items-end justify-between px-1 gap-0.5">
                    {/* Simple dummy sparkline using divs */}
                    {[42, 58, 65, 48, 72, 55, 68, 75, 62, 80, 71, 85, 78, 69, 74, 82].map(
                      (height, i) => (
                        <div
                          key={i}
                          className="flex-1 bg-primary/60 rounded-t transition-all"
                          style={{ height: `${height}%` }}
                          title={`${height}ms`}
                        />
                      )
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1 text-center">
                    Avg: {monitor.latency}
                  </p>
                </div>
              </div>
            </form>
          </DrawerBody>

          <DrawerFooter>
            <Button type="button" variant="destructive" onClick={handleDelete} className="mr-auto">
              <Trash2 className="h-4 w-4" />
              Delete Monitor
            </Button>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" form="edit-monitor-form">
              <Save className="h-4 w-4" />
              Save Changes
            </Button>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>

      {/* Create Alert Rule Modal */}
      <CreateAlertDialog
        open={createAlertDialogOpen}
        onOpenChange={setCreateAlertDialogOpen}
        onSave={handleCreateAlertRule}
      />
    </>
  );
}
