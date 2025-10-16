"use client";

import { useState } from "react";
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
import { Select } from "@/components/ui/select";
import { Plus } from "lucide-react";
import { Monitor, NETWORKS, EVENT_TYPES } from "@/lib/types/monitor";

interface AddMonitorDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAdd: (monitor: Omit<Monitor, "id">) => void;
}

export function AddMonitorDialog({ open, onOpenChange, onAdd }: AddMonitorDialogProps) {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [network, setNetwork] = useState<Monitor["network"]>("ethereum");
  const [eventType, setEventType] = useState<Monitor["eventType"]>("transfer");
  const [threshold, setThreshold] = useState("");
  const [interval, setInterval] = useState("300");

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

    onAdd(newMonitor);

    // Reset form
    setName("");
    setAddress("");
    setNetwork("ethereum");
    setEventType("transfer");
    setThreshold("");
    setInterval("300");

    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Add Monitor</DialogTitle>
          <DialogDescription>
            Create a new monitor to track contract events in real-time
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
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
            <Input
              id="contract-address"
              placeholder="0x..."
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              pattern="^0x[a-fA-F0-9]{40}$"
              title="Please enter a valid Ethereum address"
              required
            />
          </div>

          <div className="grid gap-4 grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="network">
                Network <span className="text-destructive">*</span>
              </Label>
              <Select
                id="network"
                value={network}
                onChange={(e) => setNetwork(e.target.value as Monitor["network"])}
                required
              >
                {NETWORKS.map((net) => (
                  <option key={net.value} value={net.value}>
                    {net.label}
                  </option>
                ))}
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="event-type">
                Event Type <span className="text-destructive">*</span>
              </Label>
              <Select
                id="event-type"
                value={eventType}
                onChange={(e) => setEventType(e.target.value as Monitor["eventType"])}
                required
              >
                {EVENT_TYPES.map((type) => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="threshold">Threshold</Label>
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

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">
              <Plus className="h-4 w-4" />
              Create Monitor
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
