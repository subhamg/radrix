"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";
import { Shield, AlertTriangle, CheckCircle, XCircle, TrendingUp, FileCode } from "lucide-react";
import { cn } from "@/lib/utils";

interface Issue {
  id: string;
  title: string;
  description: string;
  line?: number;
  recommendation: string;
}

interface AuditReportData {
  contractAddress: string;
  network: string;
  timestamp: string;
  riskScore: number;
  totalIssues: number;
  issues: {
    critical: Issue[];
    high: Issue[];
    medium: Issue[];
    low: Issue[];
  };
  gasOptimization?: {
    score: number;
    suggestions: string[];
  };
  bestPractices?: {
    score: number;
    findings: string[];
  };
}

interface AuditReportProps {
  data?: AuditReportData;
  isLoading?: boolean;
}

export function AuditReport({ data, isLoading = false }: AuditReportProps) {
  if (isLoading) {
    return (
      <Card className="shadow-soft">
        <CardHeader>
          <Skeleton className="h-6 w-48" />
          <Skeleton className="h-4 w-64 mt-2" />
        </CardHeader>
        <CardContent className="space-y-4">
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-24 w-full" />
        </CardContent>
      </Card>
    );
  }

  if (!data) {
    return null;
  }

  const getRiskColor = (score: number) => {
    if (score >= 70) return "text-destructive";
    if (score >= 40) return "text-warning";
    return "text-success";
  };

  const getRiskLevel = (score: number) => {
    if (score >= 70) return "Critical Risk";
    if (score >= 40) return "Medium Risk";
    return "Low Risk";
  };

  const severityConfig = {
    critical: {
      color: "destructive" as const,
      icon: XCircle,
      textColor: "text-destructive",
    },
    high: {
      color: "warning" as const,
      icon: AlertTriangle,
      textColor: "text-warning",
    },
    medium: {
      color: "warning" as const,
      icon: AlertTriangle,
      textColor: "text-yellow-600 dark:text-yellow-500",
    },
    low: {
      color: "secondary" as const,
      icon: CheckCircle,
      textColor: "text-muted-foreground",
    },
  };

  return (
    <div className="space-y-6">
      {/* Risk Score Overview */}
      <Card className="shadow-soft border-2">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-primary" />
              <CardTitle>Audit Report</CardTitle>
            </div>
            <Badge variant="outline" className="text-xs">
              {new Date(data.timestamp).toLocaleString()}
            </Badge>
          </div>
          <CardDescription>
            Contract: <code className="text-xs">{data.contractAddress}</code> on {data.network}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Risk Score</span>
                <span className={cn("text-3xl font-bold", getRiskColor(data.riskScore))}>
                  {data.riskScore}
                  <span className="text-sm text-muted-foreground">/100</span>
                </span>
              </div>
              <Progress
                value={data.riskScore}
                className={cn(
                  "h-3",
                  data.riskScore >= 70
                    ? "[&>div]:bg-destructive"
                    : data.riskScore >= 40
                      ? "[&>div]:bg-warning"
                      : "[&>div]:bg-success"
                )}
              />
              <p className="text-sm text-muted-foreground">{getRiskLevel(data.riskScore)}</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-border p-3">
                <p className="text-xs text-muted-foreground">Total Issues</p>
                <p className="text-2xl font-bold mt-1">{data.totalIssues}</p>
              </div>
              <div className="rounded-lg border border-border p-3">
                <p className="text-xs text-muted-foreground">Critical</p>
                <p className="text-2xl font-bold mt-1 text-destructive">
                  {data.issues.critical.length}
                </p>
              </div>
              <div className="rounded-lg border border-border p-3">
                <p className="text-xs text-muted-foreground">High</p>
                <p className="text-2xl font-bold mt-1 text-warning">{data.issues.high.length}</p>
              </div>
              <div className="rounded-lg border border-border p-3">
                <p className="text-xs text-muted-foreground">Medium & Low</p>
                <p className="text-2xl font-bold mt-1">
                  {data.issues.medium.length + data.issues.low.length}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Issues by Severity */}
      {(["critical", "high", "medium", "low"] as const).map((severity) => {
        const issues = data.issues[severity];
        if (issues.length === 0) return null;

        const config = severityConfig[severity];
        const Icon = config.icon;

        return (
          <Card key={severity} className="shadow-soft">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Icon className={cn("h-5 w-5", config.textColor)} />
                <CardTitle className="capitalize">
                  {severity} Severity Issues ({issues.length})
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {issues.map((issue) => (
                <Alert key={issue.id} variant={config.color} className="border-l-4">
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <AlertTitle className="flex items-center gap-2">
                        {issue.title}
                        {issue.line && (
                          <Badge variant="outline" className="text-xs font-mono">
                            Line {issue.line}
                          </Badge>
                        )}
                      </AlertTitle>
                    </div>
                    <AlertDescription>
                      <p className="text-sm mb-2">{issue.description}</p>
                      <div className="rounded-lg bg-muted/50 p-3 mt-2">
                        <p className="text-xs font-medium mb-1">Recommendation:</p>
                        <p className="text-xs">{issue.recommendation}</p>
                      </div>
                    </AlertDescription>
                  </div>
                </Alert>
              ))}
            </CardContent>
          </Card>
        );
      })}

      {/* Gas Optimization & Best Practices */}
      <div className="grid gap-6 md:grid-cols-2">
        {data.gasOptimization && (
          <Card className="shadow-soft">
            <CardHeader>
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                <CardTitle>Gas Optimization</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Optimization Score</span>
                <span className="text-2xl font-bold">{data.gasOptimization.score}%</span>
              </div>
              <Progress value={data.gasOptimization.score} className="h-2" />
              <div className="space-y-2 mt-4">
                <p className="text-sm font-medium">Suggestions:</p>
                <ul className="space-y-1">
                  {data.gasOptimization.suggestions.map((suggestion, idx) => (
                    <li key={idx} className="text-xs text-muted-foreground flex gap-2">
                      <span className="text-primary">•</span>
                      <span>{suggestion}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        )}

        {data.bestPractices && (
          <Card className="shadow-soft">
            <CardHeader>
              <div className="flex items-center gap-2">
                <FileCode className="h-5 w-5 text-primary" />
                <CardTitle>Best Practices</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Compliance Score</span>
                <span className="text-2xl font-bold">{data.bestPractices.score}%</span>
              </div>
              <Progress value={data.bestPractices.score} className="h-2" />
              <div className="space-y-2 mt-4">
                <p className="text-sm font-medium">Findings:</p>
                <ul className="space-y-1">
                  {data.bestPractices.findings.map((finding, idx) => (
                    <li key={idx} className="text-xs text-muted-foreground flex gap-2">
                      <span className="text-primary">•</span>
                      <span>{finding}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* TODO Placeholder */}
      <Card className="shadow-soft border-dashed bg-muted/20">
        <CardContent className="py-6 text-center">
          <p className="text-sm text-muted-foreground">
            💡 <strong>TODO:</strong> Connect with backend API for real-time security audits
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
