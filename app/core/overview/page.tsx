"use client";

import { useState } from "react";
import Link from "next/link";
import { PageHeader } from "@/components/core/page-header";
import { StatCard } from "@/components/core/stat-card";
import { OnboardingBanner } from "@/components/core/onboarding-banner";
import { SecurityScoreModal } from "@/components/core/security-score-modal";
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
import { LineChart, PieChart } from "@/components/ui/charts";
import { mockStats, mockAuditLogs } from "@/lib/mock-data";
import { mockAlertsPerDay, mockIssuesDistribution } from "@/lib/mock-data/charts";
import { Shield, Activity, AlertTriangle, TrendingUp, Play, Info } from "lucide-react";

const icons = [Shield, Activity, AlertTriangle, TrendingUp];

export default function OverviewPage() {
  const [scoreModalOpen, setScoreModalOpen] = useState(false);

  // Find security score from stats
  const securityScore = mockStats.find((s) => s.title === "Security Score");
  const scoreValue = securityScore ? parseFloat(securityScore.value) : 94.2;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Overview"
        description="Monitor your contract security and system health at a glance"
        actions={
          <Link href="/core/audit/run">
            <Button size="sm">
              <Play className="h-4 w-4" />
              Run New Audit
            </Button>
          </Link>
        }
      />

      {/* Onboarding Banner */}
      <OnboardingBanner />

      {/* Stats Grid */}
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {mockStats.map((stat, idx) => {
          const isSecurityScore = stat.title === "Security Score";
          return (
            <div key={stat.id} className="relative">
              <StatCard
                title={stat.title}
                value={stat.value}
                change={stat.change}
                trend={stat.trend}
                icon={icons[idx]}
              />
              {isSecurityScore && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-2 right-2 h-6 w-6"
                  onClick={() => setScoreModalOpen(true)}
                  title="How is this calculated?"
                >
                  <Info className="h-4 w-4 text-muted-foreground hover:text-primary" />
                </Button>
              )}
            </div>
          );
        })}
      </section>

      {/* Charts Section */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle>Alerts Per Day</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <LineChart data={mockAlertsPerDay} xKey="date" yKey="alerts" />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle>Issues Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <PieChart data={mockIssuesDistribution} />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="shadow-soft">
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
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
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Security Score Modal */}
      <SecurityScoreModal
        open={scoreModalOpen}
        onOpenChange={setScoreModalOpen}
        score={scoreValue}
      />
    </div>
  );
}
