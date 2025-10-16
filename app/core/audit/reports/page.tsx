"use client";

import Link from "next/link";
import { PageHeader } from "@/components/core/page-header";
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
import { mockPastAudits } from "@/lib/mock-data";
import { exportToCSV } from "@/lib/export-utils";
import { Download, Eye } from "lucide-react";

export default function AuditReportsPage() {
  const getRiskScoreVariant = (score: number) => {
    if (score >= 70) return "destructive";
    if (score >= 40) return "warning";
    return "success";
  };

  const getStatusVariant = (status: string) => {
    if (status === "completed") return "success";
    if (status === "in-progress") return "warning";
    return "destructive";
  };

  const prepareAuditsForExport = () => {
    return mockPastAudits.map((audit) => ({
      Date: new Date(audit.date).toLocaleDateString(),
      Contract: audit.contractName,
      Address: audit.contractAddress,
      Network: audit.network,
      "Risk Score": audit.riskScore,
      Status: audit.status,
    }));
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Audit Reports"
        description="View and manage past contract audit reports"
        actions={
          <Button
            variant="outline"
            size="sm"
            onClick={() => exportToCSV(prepareAuditsForExport(), "audit-reports-history")}
          >
            <Download className="h-4 w-4" />
            Export History
          </Button>
        }
      />

      {/* Past Audits Table */}
      <Card className="shadow-soft">
        <CardHeader>
          <CardTitle>Past Audits ({mockPastAudits.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Contract</TableHead>
                <TableHead>Network</TableHead>
                <TableHead>Risk Score</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockPastAudits.map((audit) => (
                <TableRow key={audit.id}>
                  <TableCell className="font-mono text-xs">
                    {new Date(audit.date).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium text-sm">{audit.contractName}</p>
                      <p className="text-xs text-muted-foreground font-mono">
                        {audit.contractAddress.slice(0, 10)}...
                      </p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{audit.network}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Badge variant={getRiskScoreVariant(audit.riskScore)}>
                        {audit.riskScore}
                      </Badge>
                      <span className="text-xs text-muted-foreground">/100</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getStatusVariant(audit.status)} className="capitalize">
                      {audit.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Link href={`/core/audit/reports/${audit.id}`}>
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                        View Report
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
