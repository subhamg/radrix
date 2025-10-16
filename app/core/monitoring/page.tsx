"use client";

import { useState } from "react";
import { PageHeader } from "@/components/core/page-header";
import { AddMonitorDrawer } from "@/components/core/add-monitor-drawer";
import { MonitorSettingsDrawer } from "@/components/core/monitor-settings-drawer";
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
import { Plus, Play, Pause, Settings, Download } from "lucide-react";
import { Monitor } from "@/lib/types/monitor";
import { exportToCSV, prepareMonitorsForExport } from "@/lib/export-utils";

// Initial mock monitors with full type compliance
const initialMonitors: Monitor[] = [
  {
    id: "1",
    name: "Token Balance Monitor",
    address: "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb",
    network: "ethereum",
    eventType: "transfer",
    threshold: "> 100 ETH",
    interval: 300,
    status: "active",
    lastRun: "2 minutes ago",
    latency: "145ms",
    notifications: {
      email: true,
      slack: false,
      webhook: false,
    },
  },
  {
    id: "2",
    name: "Governance Vote Tracker",
    address: "0x89205A3A3b2A69De6Dbf7f01ED13B2108B2c43e7",
    network: "polygon",
    eventType: "proposal",
    threshold: "",
    interval: 600,
    status: "active",
    lastRun: "5 minutes ago",
    latency: "223ms",
    notifications: {
      email: true,
      slack: true,
      webhook: false,
    },
  },
  {
    id: "3",
    name: "Treasury Balance Check",
    address: "0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984",
    network: "bsc",
    eventType: "withdraw",
    threshold: "> 50 BNB",
    interval: 900,
    status: "paused",
    lastRun: "1 hour ago",
    latency: "189ms",
    notifications: {
      email: false,
      slack: false,
      webhook: true,
    },
  },
];

export default function MonitoringPage() {
  // TODO: Replace mock state with backend API calls
  const [monitors, setMonitors] = useState<Monitor[]>(initialMonitors);
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [settingsDialogOpen, setSettingsDialogOpen] = useState(false);
  const [selectedMonitor, setSelectedMonitor] = useState<Monitor | null>(null);

  const handleAddMonitor = (newMonitor: Omit<Monitor, "id">) => {
    const monitor: Monitor = {
      ...newMonitor,
      id: Date.now().toString(),
    };
    setMonitors([...monitors, monitor]);
  };

  const handleToggleStatus = (monitorId: string) => {
    setMonitors(
      monitors.map((m) =>
        m.id === monitorId ? { ...m, status: m.status === "active" ? "paused" : "active" } : m
      )
    );
  };

  const handleOpenSettings = (monitor: Monitor) => {
    setSelectedMonitor(monitor);
    setSettingsDialogOpen(true);
  };

  const handleSaveMonitor = (updatedMonitor: Monitor) => {
    setMonitors(monitors.map((m) => (m.id === updatedMonitor.id ? updatedMonitor : m)));
  };

  const handleDeleteMonitor = (monitorId: string) => {
    setMonitors(monitors.filter((m) => m.id !== monitorId));
  };

  // Calculate failed runs (dummy data)
  const failedRuns = monitors.filter((m) => m.status === "paused").length;

  // Network badge color mapping
  const getNetworkBadgeVariant = (network: Monitor["network"]) => {
    const variants = {
      ethereum: "default",
      polygon: "secondary",
      bsc: "warning",
      arbitrum: "outline",
      optimism: "outline",
    } as const;
    return variants[network] || "outline";
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Monitoring"
        description="Manage and track your smart contract monitors in real-time."
        actions={
          <>
            <Button
              variant="outline"
              size="sm"
              onClick={() => exportToCSV(prepareMonitorsForExport(monitors), "monitors")}
            >
              <Download className="h-4 w-4" />
              Export CSV
            </Button>
            <Button size="sm" onClick={() => setAddDialogOpen(true)}>
              <Plus className="h-4 w-4" />
              Add Monitor
            </Button>
          </>
        }
      />

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="shadow-soft">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Monitors
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{monitors.length}</p>
          </CardContent>
        </Card>
        <Card className="shadow-soft">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Active Monitors
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-success">
              {monitors.filter((m) => m.status === "active").length}
            </p>
          </CardContent>
        </Card>
        <Card className="shadow-soft">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Average Latency
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">
              {monitors.length > 0
                ? Math.round(
                    monitors.reduce((acc, m) => acc + parseInt(m.latency), 0) / monitors.length
                  )
                : 0}
              <span className="text-lg text-muted-foreground ml-1">ms</span>
            </p>
          </CardContent>
        </Card>
        <Card className="shadow-soft">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Failed Runs</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-destructive">{failedRuns}</p>
          </CardContent>
        </Card>
      </div>

      {/* Active Monitors */}
      <Card className="shadow-soft">
        <CardHeader>
          <CardTitle>Active Monitors ({monitors.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {monitors.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <p>No monitors yet. Click &quot;Add Monitor&quot; to create one.</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Monitor Name</TableHead>
                  <TableHead>Network</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Last Run</TableHead>
                  <TableHead>Latency</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {monitors.map((monitor) => (
                  <TableRow key={monitor.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium">{monitor.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {monitor.address.slice(0, 10)}...
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={getNetworkBadgeVariant(monitor.network)}
                        className="capitalize"
                      >
                        {monitor.network}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={monitor.status === "active" ? "success" : "secondary"}>
                        {monitor.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {monitor.lastRun}
                    </TableCell>
                    <TableCell className="font-mono text-xs">{monitor.latency}</TableCell>
                    <TableCell>
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleToggleStatus(monitor.id)}
                          title={monitor.status === "active" ? "Pause monitor" : "Resume monitor"}
                        >
                          {monitor.status === "active" ? (
                            <Pause className="h-4 w-4" />
                          ) : (
                            <Play className="h-4 w-4" />
                          )}
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleOpenSettings(monitor)}
                          title="Monitor settings"
                        >
                          <Settings className="h-4 w-4" />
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

      {/* Drawers */}
      <AddMonitorDrawer
        open={addDialogOpen}
        onOpenChange={setAddDialogOpen}
        onAdd={handleAddMonitor}
      />

      <MonitorSettingsDrawer
        open={settingsDialogOpen}
        onOpenChange={setSettingsDialogOpen}
        monitor={selectedMonitor}
        onSave={handleSaveMonitor}
        onDelete={handleDeleteMonitor}
      />
    </div>
  );
}
