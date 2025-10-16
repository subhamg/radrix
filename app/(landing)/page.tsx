"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import {
  Shield,
  Activity,
  Zap,
  Code,
  Bell,
  TrendingUp,
  CheckCircle,
  ArrowRight,
  Github,
  Twitter,
  Linkedin,
  AlertTriangle,
  Lock,
  RefreshCw,
} from "lucide-react";

export default function LandingPage() {
  const features = [
    {
      icon: Shield,
      title: "AI-Powered Audits",
      description:
        "Advanced machine learning algorithms detect vulnerabilities and security risks in real-time.",
    },
    {
      icon: Activity,
      title: "Real-Time Monitoring",
      description:
        "24/7 contract monitoring with instant alerts for suspicious activities and transactions.",
    },
    {
      icon: TrendingUp,
      title: "Risk Scoring",
      description:
        "Get comprehensive security scores based on audits, monitors, and threat intelligence.",
    },
    {
      icon: Code,
      title: "Developer API",
      description:
        "Easy-to-integrate REST API for seamless integration into your development workflow.",
    },
    {
      icon: Bell,
      title: "Smart Alerts",
      description: "Customizable notifications via Email, Slack, Telegram, and Webhooks.",
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Deploy audits and monitors in seconds across Ethereum, Polygon, BSC, and more.",
    },
  ];

  const problems = [
    { icon: AlertTriangle, text: "Smart contract vulnerabilities lead to $1.8B+ in annual losses" },
    { icon: Lock, text: "Upgrade mechanisms can be exploited by malicious actors" },
    { icon: RefreshCw, text: "Lack of real-time monitoring allows attacks to go undetected" },
  ];

  const solutions = [
    { icon: Shield, text: "AI-powered audits detect critical issues before deployment" },
    { icon: Activity, text: "Continuous monitoring with instant threat detection" },
    { icon: TrendingUp, text: "Proactive risk scoring and actionable security insights" },
  ];

  const pricingPlans = [
    {
      name: "Free",
      price: "0",
      description: "Perfect for testing and small projects",
      features: [
        "5 contract audits/month",
        "2 active monitors",
        "Basic risk scoring",
        "Community support",
        "7-day audit history",
      ],
      cta: "Start Free",
      highlighted: false,
    },
    {
      name: "Pro",
      price: "99",
      description: "For serious developers and teams",
      features: [
        "Unlimited audits",
        "20 active monitors",
        "Advanced risk analytics",
        "Priority support",
        "90-day audit history",
        "API access",
        "Slack & Telegram alerts",
      ],
      cta: "Start Pro Trial",
      highlighted: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "For organizations at scale",
      features: [
        "Unlimited everything",
        "Dedicated support",
        "Custom integrations",
        "SLA guarantees",
        "On-premise deployment",
        "Advanced compliance tools",
        "Custom alerting logic",
      ],
      cta: "Contact Sales",
      highlighted: false,
    },
  ];

  const faqs = [
    {
      question: "How does the AI-powered audit work?",
      answer:
        "Our AI engine analyzes your smart contract code using advanced machine learning models trained on thousands of audited contracts and known vulnerabilities. It checks for common patterns like reentrancy, overflow risks, access control issues, and provides detailed recommendations.",
    },
    {
      question: "Which blockchain networks are supported?",
      answer:
        "ChainShield supports Ethereum, Polygon, Binance Smart Chain (BSC), Arbitrum, Optimism, and Avalanche. We're continuously adding support for more EVM-compatible chains.",
    },
    {
      question: "Can I integrate ChainShield into my CI/CD pipeline?",
      answer:
        "Yes! Our REST API allows you to run audits and set up monitors programmatically. You can integrate ChainShield into GitHub Actions, GitLab CI, or any other CI/CD tool to audit contracts before deployment.",
    },
    {
      question: "What happens when a security issue is detected?",
      answer:
        "When our monitoring system detects suspicious activity, you'll receive instant notifications through your configured channels (Email, Slack, Telegram, or Webhook). You'll get detailed information about the threat and recommended actions.",
    },
    {
      question: "Is my contract code kept private?",
      answer:
        "Absolutely. All contract code submitted for auditing is encrypted and stored securely. We never share your code with third parties, and you can delete audit data at any time from your dashboard.",
    },
    {
      question: "Do you offer refunds?",
      answer:
        "We offer a 14-day money-back guarantee for Pro subscriptions. If you're not satisfied with ChainShield, contact our support team for a full refund.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <Shield className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold">ChainShield</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a
                href="#features"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Features
              </a>
              <a
                href="#problems"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Problems
              </a>
              <a
                href="#pricing"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Pricing
              </a>
              <a
                href="#faq"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                FAQ
              </a>
            </div>
            <Link href="/core/overview">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div className="space-y-8">
              <Badge variant="secondary" className="w-fit">
                Trusted by 1,000+ DeFi Projects
              </Badge>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                AI-powered Smart Contract{" "}
                <span className="text-primary">Security & Monitoring</span>
              </h1>
              <p className="text-xl text-muted-foreground">
                Protect your DeFi project with real-time audits, monitoring, and actionable
                insights. Prevent exploits before they happen.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/core/overview">
                  <Button size="lg" className="w-full sm:w-auto gap-2">
                    Start Free
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/core/audit/run">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto">
                    View Demo
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-background border border-border p-8 flex items-center justify-center">
                <Shield className="h-48 w-48 text-primary/50" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problems & Solutions */}
      <section id="problems" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">
              The DeFi Security Crisis
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              $1.8 Billion Lost in DeFi Hacks Annually
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Smart contract vulnerabilities are costing the industry billions. Here&apos;s how we
              solve it.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Problems */}
            <Card className="shadow-soft">
              <CardHeader>
                <CardTitle className="text-destructive">Common Problems</CardTitle>
                <CardDescription>Critical security risks facing DeFi projects</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {problems.map((problem, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <problem.icon className="h-5 w-5 text-destructive mt-0.5 shrink-0" />
                    <p className="text-sm">{problem.text}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Solutions */}
            <Card className="shadow-soft border-primary/50">
              <CardHeader>
                <CardTitle className="text-primary">Our Solutions</CardTitle>
                <CardDescription>How ChainShield protects your contracts</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {solutions.map((solution, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <solution.icon className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                    <p className="text-sm">{solution.text}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">
              Features
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Everything You Need to Secure Your Contracts
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive security tools designed for modern DeFi development.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, idx) => (
              <Card key={idx} className="shadow-soft hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">
              Pricing
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Simple, Transparent Pricing</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Start free, scale as you grow. No hidden fees.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {pricingPlans.map((plan, idx) => (
              <Card
                key={idx}
                className={`shadow-soft relative ${
                  plan.highlighted ? "border-primary shadow-lg scale-105" : ""
                }`}
              >
                {plan.highlighted && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">Most Popular</Badge>
                )}
                <CardHeader>
                  <CardTitle>{plan.name}</CardTitle>
                  <CardDescription>{plan.description}</CardDescription>
                  <div className="mt-4">
                    <span className="text-4xl font-bold">
                      {plan.price === "Custom" ? plan.price : `$${plan.price}`}
                    </span>
                    {plan.price !== "Custom" && (
                      <span className="text-muted-foreground">/month</span>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-2">
                    {plan.features.map((feature, featureIdx) => (
                      <li key={featureIdx} className="flex items-start gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href="/core/overview">
                    <Button className="w-full" variant={plan.highlighted ? "default" : "outline"}>
                      {plan.cta}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">
              FAQ
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need to know about ChainShield.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, idx) => (
                <AccordionItem
                  key={idx}
                  value={`item-${idx}`}
                  className="border border-border rounded-lg px-6"
                >
                  <AccordionTrigger className="text-left hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary/10 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Ready to Secure Your Smart Contracts?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of developers protecting their DeFi projects with ChainShield.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/core/overview">
              <Button size="lg" className="gap-2">
                Start Free Today
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/core/audit/run">
              <Button size="lg" variant="outline">
                Run Your First Audit
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-semibold mb-4">Product</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#features" className="hover:text-foreground transition-colors">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-foreground transition-colors">
                    Pricing
                  </a>
                </li>
                <li>
                  <Link href="/core/overview" className="hover:text-foreground transition-colors">
                    Dashboard
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Resources</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Documentation
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    API Reference
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-foreground transition-colors">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Legal</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Security
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-primary" />
              <span className="font-semibold">ChainShield</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2025 ChainShield. All rights reserved.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                <Github className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
