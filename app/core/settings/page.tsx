"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { PageHeader } from "@/components/core/page-header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Save, Copy, Eye, EyeOff, Plus, Trash2, Check } from "lucide-react";
import { mockPlans, mockCurrentPlan } from "@/lib/mock-data/billing";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState("general");
  const [showApiKey, setShowApiKey] = useState(false);

  // Read tab from URL on mount and when URL changes
  useEffect(() => {
    const tabParam = searchParams.get("tab") || "general";
    setActiveTab(tabParam);
  }, [searchParams]);

  // Update URL when tab changes
  const handleTabChange = (value: string) => {
    setActiveTab(value);
    router.push(`/core/settings?tab=${value}`, { scroll: false });
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Settings" description="Manage your account and application preferences" />

      <Tabs value={activeTab} className="w-full">
        <TabsList>
          <TabsTrigger
            value="general"
            isActive={activeTab === "general"}
            onClick={() => handleTabChange("general")}
          >
            General
          </TabsTrigger>
          <TabsTrigger
            value="api"
            isActive={activeTab === "api"}
            onClick={() => handleTabChange("api")}
          >
            API Keys
          </TabsTrigger>
          <TabsTrigger
            value="team"
            isActive={activeTab === "team"}
            onClick={() => handleTabChange("team")}
          >
            Team
          </TabsTrigger>
          <TabsTrigger
            value="notifications"
            isActive={activeTab === "notifications"}
            onClick={() => handleTabChange("notifications")}
          >
            Notifications
          </TabsTrigger>
          <TabsTrigger
            value="billing"
            isActive={activeTab === "billing"}
            onClick={() => handleTabChange("billing")}
          >
            Billing
          </TabsTrigger>
        </TabsList>

        {/* General Settings */}
        {activeTab === "general" && (
          <TabsContent value="general" className="space-y-4">
            <Card className="shadow-soft">
              <CardHeader>
                <CardTitle>General Settings</CardTitle>
                <CardDescription>Update your account information and preferences</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="org-name">Organization Name</Label>
                  <Input id="org-name" placeholder="ChainShield Inc." />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="admin@chainshield.io" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="webhook">Webhook URL</Label>
                  <Input id="webhook" placeholder="https://your-domain.com/webhook" />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Email Notifications</Label>
                    <p className="text-sm text-muted-foreground">
                      Receive email alerts for critical events
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Two-Factor Authentication</Label>
                    <p className="text-sm text-muted-foreground">Add an extra layer of security</p>
                  </div>
                  <Switch />
                </div>
                <Button>
                  <Save className="h-4 w-4" />
                  Save Changes
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        )}

        {/* API Keys */}
        {activeTab === "api" && (
          <TabsContent value="api" className="space-y-4">
            <Card className="shadow-soft">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>API Keys</CardTitle>
                    <CardDescription>Manage your API keys for programmatic access</CardDescription>
                  </div>
                  <Button size="sm">
                    <Plus className="h-4 w-4" />
                    Generate Key
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  {[
                    {
                      id: "1",
                      name: "Production API Key",
                      key: "cs_prod_1234567890abcdef",
                      created: "Oct 1, 2025",
                    },
                    {
                      id: "2",
                      name: "Development API Key",
                      key: "cs_dev_abcdef1234567890",
                      created: "Sep 15, 2025",
                    },
                  ].map((apiKey) => (
                    <div
                      key={apiKey.id}
                      className="flex items-center justify-between p-4 border border-border rounded-lg"
                    >
                      <div className="flex-1">
                        <p className="font-medium text-sm">{apiKey.name}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <code className="text-xs font-mono text-muted-foreground">
                            {showApiKey ? apiKey.key : "••••••••••••••••"}
                          </code>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6"
                            onClick={() => setShowApiKey(!showApiKey)}
                          >
                            {showApiKey ? (
                              <EyeOff className="h-3 w-3" />
                            ) : (
                              <Eye className="h-3 w-3" />
                            )}
                          </Button>
                          <Button variant="ghost" size="icon" className="h-6 w-6">
                            <Copy className="h-3 w-3" />
                          </Button>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">
                          Created {apiKey.created}
                        </p>
                      </div>
                      <Button variant="ghost" size="icon">
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        )}

        {/* Team */}
        {activeTab === "team" && (
          <TabsContent value="team" className="space-y-4">
            <Card className="shadow-soft">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Team Members</CardTitle>
                    <CardDescription>Manage team access and permissions</CardDescription>
                  </div>
                  <Button size="sm">
                    <Plus className="h-4 w-4" />
                    Invite Member
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  {[
                    { email: "admin@chainshield.io", role: "Admin", joined: "Oct 2025" },
                    { email: "dev@chainshield.io", role: "Developer", joined: "Oct 2025" },
                    { email: "viewer@chainshield.io", role: "Viewer", joined: "Oct 2025" },
                  ].map((member, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-3 border border-border rounded-lg"
                    >
                      <div>
                        <p className="font-medium text-sm">{member.email}</p>
                        <p className="text-xs text-muted-foreground">
                          {member.role} · Joined {member.joined}
                        </p>
                      </div>
                      <Button variant="outline" size="sm">
                        Manage
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        )}

        {/* Notifications */}
        {activeTab === "notifications" && (
          <TabsContent value="notifications" className="space-y-4">
            <Card className="shadow-soft">
              <CardHeader>
                <CardTitle>Notification Preferences</CardTitle>
                <CardDescription>Configure how you receive alerts</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Email Notifications</Label>
                    <p className="text-sm text-muted-foreground">Receive alerts via email</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Slack Integration</Label>
                    <p className="text-sm text-muted-foreground">Send alerts to Slack channel</p>
                  </div>
                  <Switch />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Telegram Notifications</Label>
                    <p className="text-sm text-muted-foreground">Receive alerts on Telegram</p>
                  </div>
                  <Switch />
                </div>
                <div className="space-y-2 pt-2">
                  <Label htmlFor="webhook-url">Webhook URL</Label>
                  <Input id="webhook-url" placeholder="https://your-webhook.com/alerts" />
                  <p className="text-xs text-muted-foreground">
                    Receive JSON payloads for custom integrations
                  </p>
                </div>
                <Button>
                  <Save className="h-4 w-4" />
                  Save Preferences
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        )}

        {/* Billing */}
        {activeTab === "billing" && (
          <TabsContent value="billing" className="space-y-4">
            <Card className="shadow-soft">
              <CardHeader>
                <CardTitle>Subscription Plans</CardTitle>
                <CardDescription>Choose the plan that fits your needs</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-6 md:grid-cols-3">
                  {mockPlans.map((plan) => (
                    <div
                      key={plan.id}
                      className={cn(
                        "relative rounded-2xl border p-6",
                        plan.highlighted
                          ? "border-primary shadow-soft bg-accent/5"
                          : "border-border"
                      )}
                    >
                      {plan.highlighted && (
                        <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">Popular</Badge>
                      )}
                      {mockCurrentPlan === plan.id && (
                        <Badge variant="success" className="absolute -top-3 right-4">
                          <Check className="h-3 w-3" />
                          Current Plan
                        </Badge>
                      )}
                      <div className="text-center mb-6">
                        <h3 className="text-xl font-bold">{plan.name}</h3>
                        <div className="mt-4">
                          <span className="text-4xl font-bold">${plan.price}</span>
                          <span className="text-muted-foreground">/{plan.interval}</span>
                        </div>
                      </div>
                      <ul className="space-y-3 mb-6">
                        {plan.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm">
                            <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                      <Button
                        className="w-full"
                        variant={plan.highlighted ? "default" : "outline"}
                        disabled={mockCurrentPlan === plan.id}
                      >
                        {mockCurrentPlan === plan.id ? "Current Plan" : "Upgrade"}
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        )}
      </Tabs>
    </div>
  );
}
