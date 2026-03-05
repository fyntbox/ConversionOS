"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Search,
  Loader2,
  ShieldCheck,
  Clock,
  Lock,
  ChevronRight,
  CheckCircle2,
  Zap,
  TrendingUp,
  AlertCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function AnalysePage() {
  const [url, setUrl] = useState("");
  const [websiteType, setWebsiteType] = useState("saas");
  const [monthlyTraffic, setMonthlyTraffic] = useState("5000");
  const [currentCR, setCurrentCR] = useState("2.0");
  const [aiModel, setAiModel] = useState("nemotron");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleScan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;

    setIsLoading(true);
    try {
      const response = await fetch("/api/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          url,
          websiteType,
          monthlyTraffic: parseInt(monthlyTraffic) || 5000,
          currentCR: parseFloat(currentCR) || 2.0,
          avgOrderValue: 50, // Default value
          aiProvider: aiModel === "mistral" ? "ollama" : "openrouter",
          aiModel:
            aiModel === "mistral"
              ? "mistral"
              : "nvidia/nemotron-3-nano-30b-a3b:free",
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to scan");
      }

      router.push(`/dashboard/scans/${data.scanId}`);
    } catch (err: any) {
      console.error(err);
      alert(err.message || "Error scanning the page. See console for details.");
    } finally {
      setIsLoading(false);
    }
  };

  const tryWithUrl = (newUrl: string) => {
    setUrl(newUrl);
  };

  return (
    <div className="flex-1 space-y-10 p-4 md:p-8 pt-6 container mx-auto">
      <div className="flex flex-col">
        <h2 className="text-[20px] font-semibold text-foreground">
          AI Conversion Analysis
        </h2>
        <p className="text-muted-foreground text-[14px]">
          Discover revenue leaks and growth opportunities in under 60 seconds.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-5">
        <div className="lg:col-span-3 space-y-6">
          <Card className="border-border/50 bg-card/40 backdrop-blur-md overflow-hidden ring-1 ring-white/5 rounded-md shadow-none">
            <CardHeader className="bg-muted/30 border-b pb-6">
              <div className="flex items-center gap-2 text-primary mb-1">
                <Zap className="h-4 w-4 fill-primary" />
                <span className="text-[13px] font-semibold ">
                  Revenue Audit
                </span>
              </div>
              <CardTitle className="text-2xl font-semibold">
                Website Details
              </CardTitle>
              <CardDescription className="text-[14px] font-medium">
                We'll estimate how much revenue you’re losing based on these
                metrics.
              </CardDescription>
            </CardHeader>
            <form
              onSubmit={handleScan}
              className="focus-within:ring-primary/20 transition-all"
            >
              <CardContent className="space-y-8 pt-8 pb-8">
                {/* Website URL */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <label className="text-[14px] font-semibold text-foreground">
                      Website URL
                    </label>
                    <span className="text-[13px] text-muted-foreground font-medium">
                      Required
                    </span>
                  </div>
                  <Input
                    placeholder="https://yourstartup.com"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    required
                    type="url"
                    className="h-12 text-base border-border/50 bg-background/50 focus:bg-background focus:ring-primary/20 transition-all rounded-md shadow-none"
                  />
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-[13px] text-muted-foreground font-medium">
                      Try with:
                    </span>
                    <button
                      type="button"
                      onClick={() => tryWithUrl("https://stripe.com")}
                      className="text-[13px] text-primary hover:underline font-semibold"
                    >
                      stripe.com
                    </button>
                    <button
                      type="button"
                      onClick={() => tryWithUrl("https://notion.so")}
                      className="text-[13px] text-primary hover:underline font-semibold"
                    >
                      notion.so
                    </button>
                    <button
                      type="button"
                      onClick={() => tryWithUrl("https://vercel.com")}
                      className="text-[13px] text-primary hover:underline font-semibold"
                    >
                      vercel.com
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-[14px] font-semibold text-foreground">
                      Monthly Visitors
                    </label>
                    <Input
                      type="number"
                      placeholder="e.g. 10000"
                      value={monthlyTraffic}
                      onChange={(e) => setMonthlyTraffic(e.target.value)}
                      className="h-12 border-border/50 bg-background/50 rounded-md shadow-none focus:ring-primary/20"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[14px] font-semibold text-foreground">
                      Conversion Rate (%)
                    </label>
                    <Input
                      type="number"
                      step="0.01"
                      placeholder="e.g. 2.5"
                      value={currentCR}
                      onChange={(e) => setCurrentCR(e.target.value)}
                      className="h-12 border-border/50 bg-background/50 rounded-md shadow-none focus:ring-primary/20"
                    />
                  </div>
                  <div className="space-y-3 md:col-span-2">
                    <label className="text-[14px] font-semibold text-foreground">
                      AI Model
                    </label>
                    <Select value={aiModel} onValueChange={setAiModel}>
                      <SelectTrigger className="h-12 border-border/50 bg-background/50 rounded-md shadow-none focus:ring-primary/20">
                        <SelectValue placeholder="Select AI Model" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="nemotron">
                          <div className="flex flex-col">
                            <span className="font-semibold">
                              Nemotron 70B (Cloud)
                            </span>
                            <span className="text-[13px] text-muted-foreground">
                              OpenRouter Free Tier
                            </span>
                          </div>
                        </SelectItem>
                        <SelectItem value="mistral">
                          <div className="flex flex-col">
                            <span className="font-semibold">
                              Mistral 7B (Local)
                            </span>
                            <span className="text-[13px] text-muted-foreground">
                              Ollama - Mistral 7B Instruct v0.1
                            </span>
                          </div>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
              <div className="p-8 pt-0 space-y-6">
                <Button
                  disabled={isLoading}
                  className="w-full h-14 text-[15px] font-normal bg-primary hover:bg-primary/90 transition-all hover:-translate-y-1 active:scale-[0.98] group rounded-md shadow-none border-0"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-3 h-6 w-6 animate-spin" />
                      Scanning Website (takes ~30s)...
                    </>
                  ) : (
                    <>
                      <Search className="mr-3 h-5 w-5 group-hover:scale-110 " />
                      Analyze Website Opportunities
                    </>
                  )}
                </Button>

                <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
                  <div className="flex items-center gap-2 text-muted-foreground font-medium">
                    <Clock className="h-4 w-4 text-emerald-500" />
                    <span className="text-[13px]">~30 second analysis</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground font-medium">
                    <ShieldCheck className="h-4 w-4 text-emerald-500" />
                    <span className="text-[13px]">No script required</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground font-medium">
                    <Lock className="h-4 w-4 text-emerald-500" />
                    <span className="text-[13px]">Data stays private</span>
                  </div>
                </div>
              </div>
            </form>
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <Card className="border-border/50 bg-card/60 backdrop-blur-md rounded-md shadow-none ring-0">
            <CardHeader className="pb-4">
              <CardTitle className="text-[18px] font-semibold">
                What you'll receive
              </CardTitle>
              <CardDescription className="font-medium text-[13px]">
                Comprehensive conversion audit
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                {
                  title: "Conversion Friction Score",
                  icon: Zap,
                  color: "text-amber-500",
                  bg: "bg-amber-500/10",
                },
                {
                  title: "Estimated Revenue Lift",
                  icon: TrendingUp,
                  color: "text-emerald-500",
                  bg: "bg-emerald-500/10",
                },
                {
                  title: "Top 5 Conversion Fixes",
                  icon: CheckCircle2,
                  color: "text-blue-500",
                  bg: "bg-blue-500/10",
                },
                {
                  title: "AI Copy Improvements",
                  icon: AlertCircle,
                  color: "text-purple-500",
                  bg: "bg-purple-500/10",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 rounded-md hover:bg-muted/30 transition-all duration-200 group/item"
                >
                  <div
                    className={cn(
                      "p-2.5 rounded-md transition-colors",
                      item.bg,
                      item.color,
                    )}
                  >
                    <item.icon className="h-5 w-5" />
                  </div>
                  <span className="font-semibold text-[14px] group-hover/item:text-primary transition-colors">
                    {item.title}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>

          <div className="relative p-7 rounded-md border border-border/50 bg-muted/20 overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <TrendingUp className="h-24 w-24" />
            </div>
            <h4 className="font-semibold text-[18px] mb-6">How it works</h4>
            <div className="space-y-8">
              {[
                {
                  step: "1",
                  label: "Enter Website",
                  desc: "We crawl your landing page and sub-pages.",
                },
                {
                  step: "2",
                  label: "AI Analysis",
                  desc: "Our models identify UI/UX friction points.",
                },
                {
                  step: "3",
                  label: "Growth Insights",
                  desc: "Receive prioritized action steps for revenue.",
                },
              ].map((step, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="h-8 w-8 rounded-md bg-primary text-primary-foreground border-4 border-background flex items-center justify-center text-[13px] font-semibold z-10 shrink-0">
                      {step.step}
                    </div>
                    {i < 2 && <div className="w-0.5 h-full bg-border -mt-1" />}
                  </div>
                  <div className="pb-2">
                    <p className="text-[14px] font-semibold leading-none mb-1.5">
                      {step.label}
                    </p>
                    <p className="text-[13px] text-muted-foreground font-medium leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
