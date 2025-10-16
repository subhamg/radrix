"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Shield,
  Activity,
  Bell,
  Settings,
  BookOpen,
  Play,
  FileText,
  ScrollText,
} from "lucide-react";

const navItems = [
  { href: "/core/overview", label: "Overview", icon: LayoutDashboard },
  {
    href: "/core/audit",
    label: "Audit",
    icon: Shield,
    subItems: [
      { href: "/core/audit/run", label: "Run Audit", icon: Play },
      { href: "/core/audit/reports", label: "Reports", icon: FileText },
      { href: "/core/audit/logs", label: "Logs", icon: ScrollText },
    ],
  },
  { href: "/core/monitoring", label: "Monitoring", icon: Activity },
  { href: "/core/alerts", label: "Alerts", icon: Bell },
  { href: "/core/settings", label: "Settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex w-60 flex-col border-r border-border bg-card/50">
      <div className="px-4 py-5 border-b border-border">
        <h1 className="text-xl font-semibold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
          ChainShield
        </h1>
        <p className="text-xs text-muted-foreground mt-1">Security Dashboard</p>
      </div>
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname.startsWith(item.href);
          const hasSubItems = "subItems" in item && item.subItems;

          return (
            <div key={item.href}>
              <Link
                href={hasSubItems ? item.subItems[0].href : item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all",
                  isActive
                    ? "bg-accent text-foreground shadow-sm"
                    : "text-muted-foreground hover:bg-accent/70 hover:text-foreground"
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>

              {/* Sub-items */}
              {hasSubItems && isActive && (
                <div className="ml-6 mt-1 space-y-1">
                  {item.subItems.map((subItem) => {
                    const SubIcon = subItem.icon;
                    const isSubActive = pathname === subItem.href;
                    return (
                      <Link
                        key={subItem.href}
                        href={subItem.href}
                        className={cn(
                          "flex items-center gap-2 rounded-lg px-3 py-2 text-xs transition-all",
                          isSubActive
                            ? "bg-primary/10 text-primary font-medium"
                            : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
                        )}
                      >
                        <SubIcon className="h-3 w-3" />
                        {subItem.label}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>
      <div className="p-4 border-t border-border space-y-3">
        <Link
          href="/docs"
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <BookOpen className="h-4 w-4" />
          Documentation
        </Link>
        <div className="text-xs text-muted-foreground">© 2025 ChainShield</div>
      </div>
    </aside>
  );
}
