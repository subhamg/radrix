"use client";

import { useState } from "react";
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
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { MultiSelect, Option } from "@/components/ui/multi-select";
import { CreateAlertDialog } from "@/components/core/create-alert-dialog";
import { Plus, HelpCircle, CheckCircle } from "lucide-react";
import { Monitor, NETWORKS, EVENT_TYPES } from "@/lib/types/monitor";
import { AlertRule } from "@/lib/types/alert";
import { toast } from "sonner";

interface AddMonitorDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAdd: (monitor: Omit<Monitor, "id">) => void;
  availableAlertRules?: AlertRule[];
  onCreateAlertRule?: (rule: Omit<AlertRule, "id">) => void;
}

// Dummy alert rules
const DEFAULT_ALERT_RULES: Option[] = [
  { value: "large-withdrawal", label: "Large Withdrawal Alert" },
  { value: "failed-tx-spike", label: "Failed Transaction Spike" },
  { value: "contract-pause", label: "Contract Pause Event" },
];

export function AddMonitorDrawer({ open, onOpenChange, onAdd }: AddMonitorDrawerProps) {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [network, setNetwork] = useState<Monitor["network"]>("ethereum");
  const [eventType, setEventType] = useState<Monitor["eventType"]>("transfer");
  const [threshold, setThreshold] = useState("");
  const [interval, setInterval] = useState("300");
  const [isTestingConnection, setIsTestingConnection] = useState(false);
  const [selectedAlertRules, setSelectedAlertRules] = useState<string[]>([]);
  const [createAlertDialogOpen, setCreateAlertDialogOpen] = useState(false);

  const handleTestConnection = async () => {
    if (!address) {
      toast.error("Please enter a contract address first.");
      return;
    }

    setIsTestingConnection(true);

    // Simulate connection test
    setTimeout(() => {
      setIsTestingConnection(false);
      toast.success(`Successfully connected to ${network} network.`);
    }, 1500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newMonitor: Omit<Monitor, "id"> = {
      name,
      address,
      network,
      eventType,
      threshold,
      interval: parseInt(interval),
      status: "active",
      lastRun: "just now",
      latency: `${Math.floor(Math.random() * 200 + 100)}ms`,
      notifications: {
        email: true,
        slack: false,
        webhook: false,
      },
    };

    // Simulate delay
    setTimeout(() => {
      onAdd(newMonitor);
      toast.success("Monitor created successfully!");

      // Reset form
      setName("");
      setAddress("");
      setNetwork("ethereum");
      setEventType("transfer");
      setThreshold("");
      setInterval("300");
      setSelectedAlertRules([]);

      onOpenChange(false);
    }, 2000);
  };

  const handleCreateAlertRule = () => {
    toast.success("Alert rule created successfully!");
    setCreateAlertDialogOpen(false);
  };

  return (
    <TooltipProvider>
      <Drawer open={open} onOpenChange={onOpenChange}>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Add New Monitor</DrawerTitle>
            <DrawerDescription>
              Track a smart contract event in real-time and optionally link alert rules.
            </DrawerDescription>
          </DrawerHeader>

          <DrawerBody>
            <form onSubmit={handleSubmit} id="add-monitor-form" className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="monitor-name">
                  Monitor Name <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="monitor-name"
                  placeholder="e.g. Token Balance Monitor"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="contract-address">
                  Contract Address <span className="text-destructive">*</span>
                </Label>
                <div className="flex gap-2">
                  <Input
                    id="contract-address"
                    placeholder="0x..."
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    pattern="^0x[a-fA-F0-9]{40}$"
                    title="Please enter a valid Ethereum address"
                    required
                    className="flex-1"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleTestConnection}
                    disabled={isTestingConnection || !address}
                    className="shrink-0"
                  >
                    {isTestingConnection ? (
                      "Testing..."
                    ) : (
                      <>
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Test
                      </>
                    )}
                  </Button>
                </div>
              </div>

              <div className="grid gap-4 grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="network">
                    Network <span className="text-destructive">*</span>
                  </Label>
                  <Select
                    value={network}
                    onValueChange={(value) => setNetwork(value as Monitor["network"])}
                  >
                    <SelectTrigger id="network">
                      <SelectValue placeholder="Select network" />
                    </SelectTrigger>
                    <SelectContent>
                      {NETWORKS.map((net) => (
                        <SelectItem key={net.value} value={net.value}>
                          {net.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="event-type">
                    Event Type <span className="text-destructive">*</span>
                  </Label>
                  <Select
                    value={eventType}
                    onValueChange={(value) => setEventType(value as Monitor["eventType"])}
                  >
                    <SelectTrigger id="event-type">
                      <SelectValue placeholder="Select event type" />
                    </SelectTrigger>
                    <SelectContent>
                      {EVENT_TYPES.map((type) => (
                        <SelectItem key={type.value} value={type.value}>
                          {type.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-1">
                  <Label htmlFor="threshold">Threshold</Label>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <HelpCircle className="h-3.5 w-3.5 text-muted-foreground cursor-help" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Optional — alert trigger value.</p>
                    </TooltipContent>
                  </Tooltip>
                </div>
                <Input
                  id="threshold"
                  placeholder="e.g. > 100 ETH"
                  value={threshold}
                  onChange={(e) => setThreshold(e.target.value)}
                />
                <p className="text-xs text-muted-foreground">
                  Optional: Define alert threshold conditions
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="interval">
                  Check Interval (seconds) <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="interval"
                  type="number"
                  placeholder="300"
                  value={interval}
                  onChange={(e) => setInterval(e.target.value)}
                  min="60"
                  required
                />
                <p className="text-xs text-muted-foreground">Minimum: 60 seconds</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="alert-rules">Attach Alert Rules (optional)</Label>
                <MultiSelect
                  options={DEFAULT_ALERT_RULES}
                  selected={selectedAlertRules}
                  onChange={setSelectedAlertRules}
                  placeholder="Choose existing alert rules..."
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
            </form>
          </DrawerBody>

          <DrawerFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" form="add-monitor-form">
              <Plus className="h-4 w-4" />
              Create Monitor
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
    </TooltipProvider>
  );
}
