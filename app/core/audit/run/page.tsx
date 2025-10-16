"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { PageHeader } from "@/components/core/page-header";
import { AuditForm } from "@/components/core/audit-form";
import { AuditReport } from "@/components/core/audit-report";
import { mockAuditReport } from "@/lib/mock-data";

export default function RunAuditPage() {
  const router = useRouter();
  const [isAuditing, setIsAuditing] = useState(false);
  const [auditResult, setAuditResult] = useState<typeof mockAuditReport | null>(null);

  const handleRunAudit = async (data: {
    address: string;
    code?: string;
    network: string;
  }) => {
    setIsAuditing(true);
    setAuditResult(null);

    // TODO: Replace with real backend integration
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 3000));

    // Mock result with user's input
    const result = {
      ...mockAuditReport,
      contractAddress: data.address,
      network: data.network,
      timestamp: new Date().toISOString(),
    };

    setAuditResult(result);
    setIsAuditing(false);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Run Contract Audit"
        description="Analyze smart contracts for security vulnerabilities and best practices"
      />

      {/* Audit Form */}
      <AuditForm onSubmit={handleRunAudit} isLoading={isAuditing} />

      {/* Audit Report (shows after running audit) */}
      {(isAuditing || auditResult) && (
        <AuditReport data={auditResult || undefined} isLoading={isAuditing} />
      )}
    </div>
  );
}

