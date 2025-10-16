"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { X, Shield, Activity, Bell } from "lucide-react";

export function OnboardingBanner() {
  const [dismissed, setDismissed] = useState(false);

  // Check if user has dismissed the banner
  useEffect(() => {
    const isDismissed = localStorage.getItem("onboarding-dismissed");
    if (isDismissed === "true") {
      setDismissed(true);
    }
  }, []);

  const handleDismiss = () => {
    localStorage.setItem("onboarding-dismissed", "true");
    setDismissed(true);
  };

  if (dismissed) return null;

  return (
    <Card className="shadow-soft border-primary/50 bg-primary/5">
      <CardContent className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
              <span>👋</span> Welcome to ChainShield!
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              Get started by setting up your first contract audit, monitor, or alert rule to secure
              your smart contracts.
            </p>
            <div className="flex flex-wrap gap-2">
              <Link href="/core/audit/run">
                <Button size="sm" className="gap-2">
                  <Shield className="h-4 w-4" />
                  Run First Audit
                </Button>
              </Link>
              <Link href="/core/monitoring">
                <Button size="sm" variant="outline" className="gap-2">
                  <Activity className="h-4 w-4" />
                  Create Monitor
                </Button>
              </Link>
              <Link href="/core/alerts">
                <Button size="sm" variant="outline" className="gap-2">
                  <Bell className="h-4 w-4" />
                  Set Up Alerts
                </Button>
              </Link>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={handleDismiss} aria-label="Dismiss banner">
            <X className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
