"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Shield, Loader2 } from "lucide-react";

interface AuditFormProps {
  onSubmit: (data: { address: string; code?: string; network: string }) => void;
  isLoading?: boolean;
}

export function AuditForm({ onSubmit, isLoading = false }: AuditFormProps) {
  const [contractAddress, setContractAddress] = useState("");
  const [contractCode, setContractCode] = useState("");
  const [network, setNetwork] = useState("ethereum");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      address: contractAddress,
      code: contractCode || undefined,
      network,
    });
  };

  return (
    <Card className="shadow-soft">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Shield className="h-5 w-5 text-primary" />
          <CardTitle>Run Contract Audit</CardTitle>
        </div>
        <CardDescription>
          Analyze smart contract code for security vulnerabilities and best practices
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="contract-address">
                Contract Address <span className="text-destructive">*</span>
              </Label>
              <Input
                id="contract-address"
                placeholder="0x..."
                value={contractAddress}
                onChange={(e) => setContractAddress(e.target.value)}
                required
                disabled={isLoading}
                pattern="^0x[a-fA-F0-9]{40}$"
                title="Please enter a valid Ethereum address (0x...)"
              />
              <p className="text-xs text-muted-foreground">Enter the deployed contract address</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="network">
                Network <span className="text-destructive">*</span>
              </Label>
              <Select
                id="network"
                value={network}
                onChange={(e) => setNetwork(e.target.value)}
                disabled={isLoading}
                required
              >
                <option value="ethereum">Ethereum Mainnet</option>
                <option value="polygon">Polygon</option>
                <option value="bsc">Binance Smart Chain</option>
                <option value="arbitrum">Arbitrum</option>
                <option value="optimism">Optimism</option>
                <option value="avalanche">Avalanche</option>
              </Select>
              <p className="text-xs text-muted-foreground">Select the blockchain network</p>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="contract-code">Smart Contract Code (Optional)</Label>
            <Textarea
              id="contract-code"
              placeholder="// SPDX-License-Identifier: MIT&#10;pragma solidity ^0.8.0;&#10;&#10;contract MyContract {&#10;    // Paste your contract code here&#10;}"
              value={contractCode}
              onChange={(e) => setContractCode(e.target.value)}
              disabled={isLoading}
              className="min-h-[120px] font-mono text-xs"
            />
            <p className="text-xs text-muted-foreground">
              Paste contract source code for deeper analysis, or we&apos;ll fetch it from the
              blockchain
            </p>
          </div>

          <div className="flex items-center gap-2 pt-2">
            <Button type="submit" disabled={isLoading || !contractAddress}>
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Running Audit...
                </>
              ) : (
                <>
                  <Shield className="h-4 w-4" />
                  Run Audit
                </>
              )}
            </Button>
            {!isLoading && (
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setContractAddress("");
                  setContractCode("");
                  setNetwork("ethereum");
                }}
              >
                Clear
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
