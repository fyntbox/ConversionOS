"use client";

import { useState } from "react";
import {
  Eye,
  Link2,
  Target,
  TrendingUp,
  Monitor,
  Smartphone,
  Upload,
  Loader2,
  ChevronRight,
  Info,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";

export function UxAuditModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const [formData, setFormData] = useState({
    url: "",
    pageType: "landing",
    targetAudience: "",
    primaryGoal: "signup",
    deviceFocus: "desktop",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/ux-audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Failed to start audit");
      }

      const data = await res.json();
      setIsOpen(false);
      router.push(`/dashboard/ux-audit/${data.auditId}`);
    } catch (error) {
      console.error(error);
      alert(error instanceof Error ? error.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button
          variant="default"
          className="text-[13px] rounded-md shadow-none h-9 bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200"
        >
          <Eye className="mr-2 h-4 w-4" />
          UX Audit
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] border-border/50 bg-card/95 backdrop-blur-xl shadow-2xl p-0 overflow-hidden">
        <form onSubmit={handleSubmit}>
          <div className="p-6 space-y-6">
            <DialogHeader>
              <div className="flex items-center gap-2 mb-1">
                <div className="p-2 rounded-md bg-primary/10">
                  <Eye className="h-5 w-5 text-primary" />
                </div>
                <div className="flex flex-col text-left">
                  <DialogTitle className="text-xl font-semibold">
                    Start UX Audit
                  </DialogTitle>
                  <DialogDescription className="text-[13px] text-muted-foreground">
                    Analyze your page against 10 heuristics and 8 design laws.
                  </DialogDescription>
                </div>
              </div>
            </DialogHeader>

            <div className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label
                  htmlFor="url"
                  className="text-[13px] font-semibold flex items-center gap-2"
                >
                  <Link2 className="h-3.5 w-3.5 text-muted-foreground" />
                  Website URL
                </Label>
                <Input
                  id="url"
                  placeholder="https://example.com/landing-page"
                  className="h-10 text-[13px] rounded-md border-border/50 bg-background/50 focus:bg-background transition-all shadow-none"
                  value={formData.url}
                  onChange={(e) =>
                    setFormData({ ...formData, url: e.target.value })
                  }
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label
                    htmlFor="pageType"
                    className="text-[13px] font-semibold flex items-center gap-2"
                  >
                    <LayoutItemIcon className="h-3.5 w-3.5 text-muted-foreground" />
                    Page Type
                  </Label>
                  <Select
                    value={formData.pageType}
                    onValueChange={(val) =>
                      setFormData({ ...formData, pageType: val })
                    }
                  >
                    <SelectTrigger className="h-10 text-[13px] rounded-md border-border/50 bg-background/50 shadow-none">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent className="rounded-md border-border/50">
                      <SelectItem value="landing" className="text-[13px]">
                        Landing Page
                      </SelectItem>
                      <SelectItem value="saas" className="text-[13px]">
                        SaaS Interface
                      </SelectItem>
                      <SelectItem value="ecommerce" className="text-[13px]">
                        E-commerce
                      </SelectItem>
                      <SelectItem value="blog" className="text-[13px]">
                        Content/Blog
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="primaryGoal"
                    className="text-[13px] font-semibold flex items-center gap-2"
                  >
                    <Target className="h-3.5 w-3.5 text-muted-foreground" />
                    Primary Goal
                  </Label>
                  <Select
                    value={formData.primaryGoal}
                    onValueChange={(val) =>
                      setFormData({ ...formData, primaryGoal: val })
                    }
                  >
                    <SelectTrigger className="h-10 text-[13px] rounded-md border-border/50 bg-background/50 shadow-none">
                      <SelectValue placeholder="Select goal" />
                    </SelectTrigger>
                    <SelectContent className="rounded-md border-border/50">
                      <SelectItem value="signup" className="text-[13px]">
                        Sign up
                      </SelectItem>
                      <SelectItem value="purchase" className="text-[13px]">
                        Purchase
                      </SelectItem>
                      <SelectItem value="lead" className="text-[13px]">
                        Lead Gen
                      </SelectItem>
                      <SelectItem value="engagement" className="text-[13px]">
                        Engagement
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="targetAudience"
                  className="text-[13px] font-semibold flex items-center gap-2"
                >
                  <TrendingUp className="h-3.5 w-3.5 text-muted-foreground" />
                  Target Audience
                </Label>
                <Input
                  id="targetAudience"
                  placeholder="e.g. Marketing Managers in B2B SaaS"
                  className="h-10 text-[13px] rounded-md border-border/50 bg-background/50 focus:bg-background transition-all shadow-none"
                  value={formData.targetAudience}
                  onChange={(e) =>
                    setFormData({ ...formData, targetAudience: e.target.value })
                  }
                />
              </div>

              <div className="space-y-2 pt-2">
                <Label className="text-[13px] font-semibold flex items-center gap-2">
                  <Monitor className="h-3.5 w-3.5 text-muted-foreground" />
                  Device Focus
                </Label>
                <Tabs
                  value={formData.deviceFocus}
                  onValueChange={(val) =>
                    setFormData({ ...formData, deviceFocus: val })
                  }
                  className="w-full"
                >
                  <TabsList className="grid grid-cols-2 w-full h-10 bg-muted/30 p-1 rounded-md border border-border/50">
                    <TabsTrigger
                      value="desktop"
                      className="text-[13px] gap-2 data-[state=active]:bg-background data-[state=active]:shadow-sm rounded-sm"
                    >
                      <Monitor className="h-3.5 w-3.5" />
                      Desktop
                    </TabsTrigger>
                    <TabsTrigger
                      value="mobile"
                      className="text-[13px] gap-2 data-[state=active]:bg-background data-[state=active]:shadow-sm rounded-sm"
                    >
                      <Smartphone className="h-3.5 w-3.5" />
                      Mobile
                    </TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>

              <div className="p-4 rounded-md bg-primary/5 border border-primary/10 flex gap-3 text-primary">
                <Info className="h-4 w-4 shrink-0 mt-0.5" />
                <p className="text-[12px] leading-relaxed">
                  Our AI will scan the URL to identify visual hierarchy issues,
                  heuristic violations, and accessibility roadblocks.
                </p>
              </div>
            </div>
          </div>

          <DialogFooter className="bg-muted/30 px-6 py-4 flex items-center justify-between border-t border-border/50">
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Upload className="h-3.5 w-3.5" />
              <span className="text-[12px] font-medium border-b border-muted-foreground/30 cursor-pointer hover:text-foreground">
                Optional: Upload Screenshot
              </span>
            </div>
            <Button
              type="submit"
              className="px-6 h-10 rounded-md bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-[13px] shadow-none flex items-center gap-2 transition-all active:scale-95"
              disabled={loading || !formData.url}
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  Start UX Audit
                  <ChevronRight className="h-4 w-4" />
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function LayoutItemIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="M3 9h18" />
      <path d="M9 21V9" />
    </svg>
  );
}
