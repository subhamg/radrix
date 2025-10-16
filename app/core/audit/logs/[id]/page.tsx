"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { PageHeader } from "@/components/core/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Copy, Download, Eye, EyeOff } from "lucide-react";

// Mock log data - in production, fetch from API
const mockLogDetails = {
  id: "1",
  txHash: "0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef",
  contract: "TokenVault",
  contractAddress: "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb",
  network: "Ethereum",
  event: "Deposit",
  severity: "info",
  timestamp: "2025-10-03T14:32:00Z",
  blockNumber: 18234567,
  from: "0x1234567890123456789012345678901234567890",
  to: "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb",
  value: "100 ETH",
  gasUsed: "45000",
  status: "completed",
  rawPayload: {
    event: "Deposit",
    args: {
      user: "0x1234567890123456789012345678901234567890",
      amount: "100000000000000000000",
      timestamp: 1696348320,
    },
    transactionHash: "0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef",
    blockNumber: 18234567,
    logIndex: 42,
  },
};

export default function AuditLogDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const [showRawPayload, setShowRawPayload] = useState(false);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    // In production, show toast notification
    alert("Copied to clipboard!");
  };

  const exportJSON = () => {
    const dataStr = JSON.stringify(mockLogDetails, null, 2);
    const dataBlob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `audit-log-${params.id}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Audit Log Details"
        description={`Event details for transaction ${mockLogDetails.txHash.slice(0, 10)}...`}
        actions={
          <>
            <Button variant="outline" size="sm" onClick={() => router.back()}>
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
            <Button variant="outline" size="sm" onClick={exportJSON}>
              <Download className="h-4 w-4" />
              Export JSON
            </Button>
          </>
        }
      />

      {/* Main Details */}
      <Card className="shadow-soft">
        <CardHeader>
          <CardTitle>Event Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Transaction Hash</p>
              <div className="flex items-center gap-2">
                <code className="text-sm bg-muted px-2 py-1 rounded flex-1 overflow-hidden text-ellipsis">
                  {mockLogDetails.txHash}
                </code>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => copyToClipboard(mockLogDetails.txHash)}
                >
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Contract</p>
              <div>
                <p className="font-medium">{mockLogDetails.contract}</p>
                <code className="text-xs text-muted-foreground">
                  {mockLogDetails.contractAddress}
                </code>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Network</p>
              <Badge variant="outline">{mockLogDetails.network}</Badge>
            </div>

            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Event Type</p>
              <p className="font-medium">{mockLogDetails.event}</p>
            </div>

            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Severity</p>
              <Badge
                variant={
                  mockLogDetails.severity === "high"
                    ? "destructive"
                    : mockLogDetails.severity === "info"
                      ? "secondary"
                      : "warning"
                }
              >
                {mockLogDetails.severity}
              </Badge>
            </div>

            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Status</p>
              <Badge variant="success">{mockLogDetails.status}</Badge>
            </div>

            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Timestamp</p>
              <p className="font-mono text-sm">
                {new Date(mockLogDetails.timestamp).toLocaleString()}
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Block Number</p>
              <p className="font-mono text-sm">{mockLogDetails.blockNumber.toLocaleString()}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Transaction Details */}
      <Card className="shadow-soft">
        <CardHeader>
          <CardTitle>Transaction Details</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">From</p>
              <code className="text-xs bg-muted px-2 py-1 rounded block">
                {mockLogDetails.from}
              </code>
            </div>

            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">To</p>
              <code className="text-xs bg-muted px-2 py-1 rounded block">{mockLogDetails.to}</code>
            </div>

            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Value</p>
              <p className="font-medium">{mockLogDetails.value}</p>
            </div>

            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Gas Used</p>
              <p className="font-medium">{mockLogDetails.gasUsed}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Raw Payload */}
      <Card className="shadow-soft">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Raw Event Data</CardTitle>
            <Button variant="outline" size="sm" onClick={() => setShowRawPayload(!showRawPayload)}>
              {showRawPayload ? (
                <>
                  <EyeOff className="h-4 w-4" />
                  Hide
                </>
              ) : (
                <>
                  <Eye className="h-4 w-4" />
                  Show
                </>
              )}
            </Button>
          </div>
        </CardHeader>
        {showRawPayload && (
          <CardContent>
            <pre className="bg-muted p-4 rounded-lg overflow-auto text-xs">
              {JSON.stringify(mockLogDetails.rawPayload, null, 2)}
            </pre>
          </CardContent>
        )}
      </Card>
    </div>
  );
}
