import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { ChevronDown, Filter, DollarSign, Users, AlertCircle } from "lucide-react";

interface DashboardSidebarProps {
  onPriceRangeChange?: (range: string) => void;
  onAudienceChange?: (audience: string) => void;
  onPainPointChange?: (painPoint: string) => void;
  selectedPriceRange?: string;
  selectedAudiences?: string[];
  selectedPainPoints?: string[];
}

const priceRanges = [
  { id: "free", label: "Free", range: "$0" },
  { id: "budget", label: "Budget", range: "$0-$20/mo" },
  { id: "standard", label: "Standard", range: "$20-$50/mo" },
  { id: "premium", label: "Premium", range: "$50-$100/mo" },
  { id: "enterprise", label: "Enterprise", range: "$100+/mo" },
];

const audiences = [
  "Small teams",
  "Freelancers",
  "Enterprise teams",
  "Marketing agencies",
  "Content creators",
  "SEO professionals",
];

const painPoints = [
  "Deceptive billing",
  "Poor support",
  "Generic output",
  "Platform instability",
  "High pricing",
];

export default function DashboardSidebar({
  onPriceRangeChange,
  onAudienceChange,
  onPainPointChange,
  selectedPriceRange,
  selectedAudiences = [],
  selectedPainPoints = [],
}: DashboardSidebarProps) {
  const [expandedSections, setExpandedSections] = useState({
    pricing: true,
    audience: true,
    painPoints: true,
  });

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  return (
    <aside className="w-64 bg-card border-r border-border p-6 overflow-y-auto max-h-[calc(100vh-80px)]">
      <div className="flex items-center gap-2 mb-6">
        <Filter className="w-5 h-5 text-primary" />
        <h2 className="font-bold text-primary">Filters</h2>
      </div>

      {/* Pricing Filter */}
      <div className="mb-6">
        <button
          onClick={() => toggleSection("pricing")}
          className="flex items-center justify-between w-full mb-3 hover:text-primary transition-colors"
        >
          <div className="flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-accent" />
            <span className="font-semibold text-foreground">Pricing</span>
          </div>
          <ChevronDown
            className={`w-4 h-4 transition-transform ${
              expandedSections.pricing ? "rotate-180" : ""
            }`}
          />
        </button>
        {expandedSections.pricing && (
          <div className="space-y-2 ml-6">
            {priceRanges.map((range) => (
              <label key={range.id} className="flex items-center gap-2 cursor-pointer">
                <Checkbox
                  checked={selectedPriceRange === range.id}
                  onCheckedChange={() => onPriceRangeChange?.(range.id)}
                />
                <span className="text-sm text-foreground">{range.label}</span>
                <span className="text-xs text-muted-foreground">{range.range}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Audience Filter */}
      <div className="mb-6">
        <button
          onClick={() => toggleSection("audience")}
          className="flex items-center justify-between w-full mb-3 hover:text-primary transition-colors"
        >
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-accent" />
            <span className="font-semibold text-foreground">Audience</span>
          </div>
          <ChevronDown
            className={`w-4 h-4 transition-transform ${
              expandedSections.audience ? "rotate-180" : ""
            }`}
          />
        </button>
        {expandedSections.audience && (
          <div className="space-y-2 ml-6">
            {audiences.map((audience) => (
              <label key={audience} className="flex items-center gap-2 cursor-pointer">
                <Checkbox
                  checked={selectedAudiences.includes(audience)}
                  onCheckedChange={() => onAudienceChange?.(audience)}
                />
                <span className="text-sm text-foreground">{audience}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Pain Points Filter */}
      <div className="mb-6">
        <button
          onClick={() => toggleSection("painPoints")}
          className="flex items-center justify-between w-full mb-3 hover:text-primary transition-colors"
        >
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-accent" />
            <span className="font-semibold text-foreground">Pain Points</span>
          </div>
          <ChevronDown
            className={`w-4 h-4 transition-transform ${
              expandedSections.painPoints ? "rotate-180" : ""
            }`}
          />
        </button>
        {expandedSections.painPoints && (
          <div className="space-y-2 ml-6">
            {painPoints.map((painPoint) => (
              <label key={painPoint} className="flex items-center gap-2 cursor-pointer">
                <Checkbox
                  checked={selectedPainPoints.includes(painPoint)}
                  onCheckedChange={() => onPainPointChange?.(painPoint)}
                />
                <span className="text-sm text-foreground">{painPoint}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Reset Filters */}
      <Button
        variant="outline"
        className="w-full"
        onClick={() => {
          onPriceRangeChange?.("");
          // Reset other filters as needed
        }}
      >
        Reset Filters
      </Button>

      {/* Quick Stats */}
      <div className="mt-8 pt-6 border-t border-border">
        <h3 className="font-semibold text-foreground mb-4">Market Stats</h3>
        <div className="space-y-3">
          <div className="p-3 bg-primary/5 rounded-lg">
            <p className="text-xs text-muted-foreground">Average Pricing</p>
            <p className="text-lg font-bold text-primary">$31/mo</p>
          </div>
          <div className="p-3 bg-accent/5 rounded-lg">
            <p className="text-xs text-muted-foreground">Tools Analyzed</p>
            <p className="text-lg font-bold text-accent">10</p>
          </div>
          <div className="p-3 bg-red-50 rounded-lg">
            <p className="text-xs text-red-900">Top Pain Point</p>
            <p className="text-sm font-bold text-red-900">Deceptive Billing</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
