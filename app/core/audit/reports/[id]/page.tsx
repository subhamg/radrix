"use client";

import { useParams, useRouter } from "next/navigation";
import { PageHeader } from "@/components/core/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { mockPastAudits, mockAuditReport } from "@/lib/mock-data";
import {
  ChevronLeft,
  Download,
  FileJson,
  FileSpreadsheet,
  AlertTriangle,
  CheckCircle,
  Info,
  Shield,
} from "lucide-react";
import { toast } from "sonner";

export default function AuditReportDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const reportId = params.id as string;

  // Find the audit from mock data
  const audit = mockPastAudits.find((a) => a.id === reportId);

  if (!audit) {
    return (
      <div className="space-y-6">
        <PageHeader
          title="Report Not Found"
          description="The requested audit report could not be found."
        />
        <Button onClick={() => router.back()}>
          <ChevronLeft className="h-4 w-4 mr-2" /> Back to Reports
        </Button>
      </div>
    );
  }

  const getRiskScoreColor = (score: number) => {
    if (score >= 70) return "text-destructive";
    if (score >= 40) return "text-warning";
    return "text-success";
  };

  const getSeverityVariant = (severity: string) => {
    if (severity === "critical") return "destructive";
    if (severity === "high") return "warning";
    if (severity === "medium") return "default";
    return "secondary";
  };

  const getSeverityIcon = (severity: string) => {
    if (severity === "critical" || severity === "high") return AlertTriangle;
    if (severity === "medium") return Info;
    return CheckCircle;
  };

  // Flatten issues from grouped structure
  const flattenedIssues = [
    ...mockAuditReport.issues.critical.map((issue) => ({ ...issue, severity: "critical" })),
    ...mockAuditReport.issues.high.map((issue) => ({ ...issue, severity: "high" })),
    ...mockAuditReport.issues.medium.map((issue) => ({ ...issue, severity: "medium" })),
    ...mockAuditReport.issues.low.map((issue) => ({ ...issue, severity: "low" })),
  ];

  // Export handlers
  const handleExportJson = () => {
    const reportData = {
      audit,
      report: mockAuditReport,
      exportedAt: new Date().toISOString(),
    };

    const dataStr =
      "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(reportData, null, 2));
    const downloadAnchorNode = document.createElement("a");
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", `audit-report-${reportId}.json`);
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
    toast.success("JSON report exported successfully");
  };

  const handleExportCsv = () => {
    // Prepare issues for CSV export
    const issuesData = flattenedIssues.map((issue) => ({
      Severity: issue.severity,
      Title: issue.title,
      Description: issue.description,
      Line: issue.line,
      Recommendation: issue.recommendation,
    }));

    const headers = Object.keys(issuesData[0]);
    const csvContent =
      "data:text/csv;charset=utf-8," +
      [
        headers.join(","),
        ...issuesData.map((row) =>
          headers.map((h) => JSON.stringify(row[h as keyof typeof row])).join(",")
        ),
      ].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `audit-report-${reportId}-issues.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success("CSV report exported successfully");
  };

  const handleExportPdf = () => {
    // TODO: Implement PDF export with proper library
    toast.info("PDF export will be available soon");
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Audit Report Details"
        description={`Report for ${audit.contractName}`}
        actions={
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={handleExportJson}>
              <FileJson className="h-4 w-4" />
              Export JSON
            </Button>
            <Button variant="outline" size="sm" onClick={handleExportCsv}>
              <FileSpreadsheet className="h-4 w-4" />
              Export CSV
            </Button>
            <Button variant="outline" size="sm" onClick={handleExportPdf}>
              <Download className="h-4 w-4" />
              Export PDF
            </Button>
            <Button variant="ghost" size="sm" onClick={() => router.back()}>
              <ChevronLeft className="h-4 w-4" />
              Back
            </Button>
          </div>
        }
      />

      {/* Audit Summary & Security Assessment */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Audit Summary */}
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-primary" />
              Audit Summary
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground">Contract Name</p>
              <p className="font-medium">{audit.contractName}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Contract Address</p>
              <p className="font-mono text-sm">{audit.contractAddress}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Network</p>
              <Badge variant="outline">{audit.network}</Badge>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Audit Date</p>
              <p className="font-medium">{new Date(audit.date).toLocaleString()}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Status</p>
              <Badge variant="success" className="capitalize">
                {audit.status}
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Security Assessment */}
        <Card className="shadow-soft">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                Security Assessment
              </CardTitle>
              <Badge
                variant={
                  audit.riskScore >= 70
                    ? "destructive"
                    : audit.riskScore >= 40
                      ? "warning"
                      : "success"
                }
                className="text-xs font-semibold"
              >
                {audit.riskScore >= 70
                  ? "HIGH RISK"
                  : audit.riskScore >= 40
                    ? "MEDIUM RISK"
                    : "LOW RISK"}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-sm leading-relaxed text-foreground/90 space-y-3">
              <p>
                The <span className="font-semibold">{audit.contractName}</span> contract has been
                thoroughly analyzed for security vulnerabilities, gas optimization opportunities,
                and adherence to industry best practices.
              </p>
              <p>
                {audit.riskScore >= 70 &&
                  "Critical security vulnerabilities were identified that require immediate attention before deployment. The contract contains severe flaws that could lead to loss of funds or exploitation by malicious actors."}
                {audit.riskScore >= 40 &&
                  audit.riskScore < 70 &&
                  "The contract demonstrates solid implementation practices overall. The primary risks involve governance and upgradeability, which must be carefully managed. Several medium-risk findings should be addressed before production deployment."}
                {audit.riskScore < 40 &&
                  "The contract demonstrates strong security practices overall. No critical issues were detected. The identified findings are primarily minor improvements and optimizations that would further enhance code quality and efficiency."}
              </p>
              <p className="text-xs text-muted-foreground">
                This assessment is based on automated analysis and should be supplemented with
                manual security review for production deployments.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Overall Risk Score - Full Width */}
      <Card className="shadow-soft">
        <CardHeader>
          <CardTitle>Overall Risk Score</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-[1fr_2fr]">
            {/* Score Display */}
            <div className="text-center md:text-left space-y-4">
              <div className="flex items-baseline justify-center md:justify-start gap-2">
                <div className={`text-7xl font-bold ${getRiskScoreColor(audit.riskScore)}`}>
                  {audit.riskScore}
                </div>
                <div className="text-3xl text-muted-foreground font-medium">/100</div>
              </div>
              <div>
                <Badge
                  variant={
                    audit.riskScore >= 70
                      ? "destructive"
                      : audit.riskScore >= 40
                        ? "warning"
                        : "success"
                  }
                  className="text-sm font-semibold px-3 py-1"
                >
                  {audit.riskScore >= 70 && "High Risk"}
                  {audit.riskScore >= 40 && audit.riskScore < 70 && "Medium Risk"}
                  {audit.riskScore < 40 && "Low Risk"}
                </Badge>
              </div>
            </div>

            {/* Progress Bar & Issue Breakdown */}
            <div className="space-y-6">
              <div className="space-y-2">
                <Progress
                  value={audit.riskScore}
                  className={`h-4 ${
                    audit.riskScore >= 70
                      ? "[&>div]:bg-destructive"
                      : audit.riskScore >= 40
                        ? "[&>div]:bg-warning"
                        : "[&>div]:bg-success"
                  }`}
                />
                <p className="text-sm text-muted-foreground">
                  {audit.riskScore >= 70 && "⚠️ Immediate action recommended"}
                  {audit.riskScore >= 40 &&
                    audit.riskScore < 70 &&
                    "⚡ Review and fix issues before deployment"}
                  {audit.riskScore < 40 && "✓ Minor improvements suggested"}
                </p>
              </div>

              {/* Issue Count Breakdown */}
              <div className="grid grid-cols-4 gap-4">
                <div className="text-center p-3 rounded-lg bg-destructive/10 border border-destructive/20">
                  <div className="text-3xl font-bold text-destructive">
                    {mockAuditReport.issues.critical.length}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1 font-medium">Critical</div>
                </div>
                <div className="text-center p-3 rounded-lg bg-warning/10 border border-warning/20">
                  <div className="text-3xl font-bold text-warning">
                    {mockAuditReport.issues.high.length}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1 font-medium">High</div>
                </div>
                <div className="text-center p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
                  <div className="text-3xl font-bold text-yellow-600">
                    {mockAuditReport.issues.medium.length}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1 font-medium">Medium</div>
                </div>
                <div className="text-center p-3 rounded-lg bg-muted/30 border border-border">
                  <div className="text-3xl font-bold text-muted-foreground">
                    {mockAuditReport.issues.low.length}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1 font-medium">Low</div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Issues Breakdown */}
      <Card className="shadow-soft">
        <CardHeader>
          <CardTitle>Security Issues ({flattenedIssues.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Severity</TableHead>
                <TableHead>Issue</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Recommendation</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {flattenedIssues.map((issue, idx) => {
                const Icon = getSeverityIcon(issue.severity);
                return (
                  <TableRow key={issue.id || idx}>
                    <TableCell>
                      <Badge variant={getSeverityVariant(issue.severity)} className="capitalize">
                        <Icon className="h-3 w-3 mr-1" />
                        {issue.severity}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <p className="font-medium text-sm">{issue.title}</p>
                      <p className="text-xs text-muted-foreground mt-1">{issue.description}</p>
                    </TableCell>
                    <TableCell>
                      <code className="text-xs bg-muted px-2 py-1 rounded whitespace-nowrap">
                        Line {issue.line}
                      </code>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground max-w-xs">
                      {issue.recommendation}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Gas Optimization */}
      <Card className="shadow-soft">
        <CardHeader>
          <CardTitle>Gas Optimization Suggestions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockAuditReport.gasOptimization.suggestions.map((suggestion, idx) => (
              <div key={idx} className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
                <Info className="h-4 w-4 text-blue-500 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm">{suggestion}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Best Practices */}
      <Card className="shadow-soft">
        <CardHeader>
          <CardTitle>Best Practices Recommendations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockAuditReport.bestPractices.findings.map((finding, idx) => (
              <div key={idx} className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
                <CheckCircle className="h-4 w-4 text-primary mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm">{finding}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
