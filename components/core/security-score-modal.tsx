"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { Shield, Activity, Bell } from "lucide-react";

interface SecurityScoreModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  score: number;
}

export function SecurityScoreModal({ open, onOpenChange, score }: SecurityScoreModalProps) {
  // Calculate component scores (mock data)
  const auditScore = 95; // 50% weight
  const monitorScore = 92; // 30% weight
  const alertScore = 96; // 20% weight

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Security Score Calculation</DialogTitle>
          <DialogDescription>
            Your overall security score is calculated from three key metrics
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Overall Score */}
          <div className="text-center p-6 bg-primary/10 rounded-2xl">
            <div className="text-5xl font-bold text-primary mb-2">{score}</div>
            <p className="text-sm text-muted-foreground">Overall Security Score</p>
          </div>

          {/* Component Breakdown */}
          <div className="space-y-4">
            {/* Audit Results */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-primary" />
                  <span className="font-medium text-sm">Audit Results</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold">{auditScore}</span>
                  <span className="text-xs text-muted-foreground">50% weight</span>
                </div>
              </div>
              <Progress value={auditScore} className="h-2" />
              <p className="text-xs text-muted-foreground">
                Based on contract audit scores and vulnerability findings
              </p>
            </div>

            {/* Active Monitors */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Activity className="h-4 w-4 text-primary" />
                  <span className="font-medium text-sm">Active Monitors</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold">{monitorScore}</span>
                  <span className="text-xs text-muted-foreground">30% weight</span>
                </div>
              </div>
              <Progress value={monitorScore} className="h-2" />
              <p className="text-xs text-muted-foreground">
                Coverage and performance of active monitoring systems
              </p>
            </div>

            {/* Alert Configuration */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Bell className="h-4 w-4 text-primary" />
                  <span className="font-medium text-sm">Alert Configuration</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold">{alertScore}</span>
                  <span className="text-xs text-muted-foreground">20% weight</span>
                </div>
              </div>
              <Progress value={alertScore} className="h-2" />
              <p className="text-xs text-muted-foreground">
                Quality and coverage of alert rules and notifications
              </p>
            </div>
          </div>

          {/* Formula */}
          <div className="p-4 bg-muted/50 rounded-lg">
            <p className="text-xs font-mono text-center">
              Score = (Audit × 0.5) + (Monitors × 0.3) + (Alerts × 0.2)
            </p>
            <p className="text-xs text-muted-foreground text-center mt-2">
              = ({auditScore} × 0.5) + ({monitorScore} × 0.3) + ({alertScore} × 0.2) ≈ {score}
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
