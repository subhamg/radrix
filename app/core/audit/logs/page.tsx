"use client";

import { useState } from "react";
import Link from "next/link";
import { PageHeader } from "@/components/core/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { mockAuditLogs } from "@/lib/mock-data";
import { exportToCSV, prepareAuditLogsForExport } from "@/lib/export-utils";
import { Filter, Download, FileText } from "lucide-react";

export default function AuditLogsPage() {
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const handleResetFilters = () => {
    setDateFrom("");
    setDateTo("");
    setStatusFilter("");
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Audit Logs"
        description="View and filter contract event logs"
        actions={
          <Button
            variant="outline"
            size="sm"
            onClick={() => exportToCSV(prepareAuditLogsForExport(mockAuditLogs), "audit-logs")}
          >
            <Download className="h-4 w-4" />
            Export Logs CSV
          </Button>
        }
      />

      {/* Event Log Filters */}
      <Card className="shadow-soft">
        <CardHeader>
          <CardTitle>Filter Logs</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="date-from">From Date</Label>
              <Input
                id="date-from"
                type="date"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="date-to">To Date</Label>
              <Input
                id="date-to"
                type="date"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Input
                id="status"
                placeholder="All statuses"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              />
            </div>
          </div>
          <div className="mt-4 flex gap-2">
            <Button>
              <Filter className="h-4 w-4" />
              Apply Filters
            </Button>
            <Button variant="outline" onClick={handleResetFilters}>
              Reset
            </Button>
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            💡 TODO: Connect filters to backend API for live filtering
          </p>
        </CardContent>
      </Card>

      {/* Contract Event Logs */}
      <Card className="shadow-soft">
        <CardHeader>
          <CardTitle>Contract Event Logs ({mockAuditLogs.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Timestamp</TableHead>
                <TableHead>Contract</TableHead>
                <TableHead>Event</TableHead>
                <TableHead>Severity</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockAuditLogs.map((log) => (
                <TableRow key={log.id}>
                  <TableCell className="font-mono text-xs">
                    {new Date(log.timestamp).toLocaleString()}
                  </TableCell>
                  <TableCell className="font-medium">{log.contract}</TableCell>
                  <TableCell>{log.event}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        log.severity === "high"
                          ? "destructive"
                          : log.severity === "info"
                            ? "secondary"
                            : "warning"
                      }
                    >
                      {log.severity}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={log.status === "completed" ? "success" : "warning"}>
                      {log.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Link href={`/core/audit/logs/${log.id}`}>
                      <Button variant="ghost" size="sm">
                        <FileText className="h-4 w-4" />
                        View Details
                      </Button>
                    </Link>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

