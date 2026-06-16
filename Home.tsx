import { useState, useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Search, TrendingUp, AlertCircle, Lightbulb, BarChart3, Grid3x3, Download, Zap, Target, Shield } from "lucide-react";
import DashboardSidebar from "@/components/DashboardSidebar";
import CompetitorChart from "@/components/CompetitorChart";
import AnimatedStats from "@/components/AnimatedStats";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { motion } from "framer-motion";

const competitors = [
  {
    id: 1,
    name: "Semrush Content Toolkit",
    pricing: "$60/month",
    priceRange: "premium",
    audience: ["Small teams", "SEO professionals"],
    features: ["SEO-optimized blog generation", "Topic Finder", "Content Optimizer"],
    painPoints: ["Limited customization"],
    strengths: "Real-time SEO data integration",
    rating: 4.5,
  },
  {
    id: 2,
    name: "Jasper.ai",
    pricing: "$49-$69/month",
    priceRange: "premium",
    audience: ["Enterprise teams", "Marketing agencies"],
    features: ["50+ templates", "Brand Voice", "Multi-channel campaigns"],
    painPoints: ["Deceptive billing", "Poor support", "Generic output"],
    strengths: "Extensive template library",
    rating: 3.5,
  },
  {
    id: 3,
    name: "Copy.ai",
    pricing: "$36/month",
    priceRange: "standard",
    audience: ["Enterprise teams"],
    features: ["Marketing/Sales automation", "100+ templates", "Workflow design"],
    painPoints: ["Poor support", "Platform instability", "Generic output"],
    strengths: "Powerful automation workflows",
    rating: 2.0,
  },
  {
    id: 4,
    name: "Anyword",
    pricing: "$39-$79/month",
    priceRange: "premium",
    audience: ["Enterprise teams"],
    features: ["Predictive performance scores", "Audience insights", "Ad copy optimization"],
    painPoints: ["High pricing"],
    strengths: "Data-driven performance metrics",
    rating: 4.8,
  },
  {
    id: 5,
    name: "Writesonic",
    pricing: "$16/month",
    priceRange: "standard",
    audience: ["Freelancers", "Content creators", "SEO professionals"],
    features: ["AI Article Writer 6.0", "Sonic Editor", "Chatsonic"],
    painPoints: ["Deceptive billing", "Generic output"],
    strengths: "Most affordable option",
    rating: 4.5,
  },
  {
    id: 6,
    name: "Grammarly",
    pricing: "$12/month",
    priceRange: "budget",
    audience: ["Professionals"],
    features: ["Grammar/style checking", "AI writing assistance", "Plagiarism detection"],
    painPoints: [],
    strengths: "Industry-leading grammar checking",
    rating: 4.8,
  },
  {
    id: 7,
    name: "QuillBot",
    pricing: "$19.95/month",
    priceRange: "standard",
    audience: ["Students", "Freelancers"],
    features: ["Paraphrasing tool", "Summarizer", "Citation generator"],
    painPoints: [],
    strengths: "Excellent paraphrasing engine",
    rating: 4.5,
  },
  {
    id: 8,
    name: "Scalenut",
    pricing: "$39-$149/month",
    priceRange: "premium",
    audience: ["SEO professionals"],
    features: ["Cruise Mode (long-form)", "SEO Hub", "Content Optimizer"],
    painPoints: ["High pricing"],
    strengths: "Specialized for SEO content",
    rating: 4.2,
  },
  {
    id: 9,
    name: "Rytr",
    pricing: "$9/month",
    priceRange: "budget",
    audience: ["Freelancers", "Small teams"],
    features: ["40+ use cases", "30+ languages", "SEO analyzer"],
    painPoints: [],
    strengths: "Budget-friendly option",
    rating: 4.5,
  },
  {
    id: 10,
    name: "Sudowrite",
    pricing: "$10-$25/month",
    priceRange: "budget",
    audience: ["Content creators"],
    features: ["Story Bible", "Sensory descriptions", "Rewrite/Expand features"],
    painPoints: [],
    strengths: "Best for creative writing",
    rating: 4.3,
  },
];

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTab, setSelectedTab] = useState("competitors");
  const [selectedPriceRange, setSelectedPriceRange] = useState("");
  const [selectedAudiences, setSelectedAudiences] = useState<string[]>([]);
  const [selectedPainPoints, setSelectedPainPoints] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);

  const generateReportMutation = trpc.report.generatePDF.useMutation();

  const filteredCompetitors = useMemo(() => {
    return competitors.filter((comp) => {
      const matchesSearch =
        comp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        comp.features.some((f) => f.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchesPrice = !selectedPriceRange || comp.priceRange === selectedPriceRange;

      const matchesAudience =
        selectedAudiences.length === 0 ||
        selectedAudiences.some((aud) => comp.audience.includes(aud));

      const matchesPainPoints =
        selectedPainPoints.length === 0 ||
        selectedPainPoints.some((pain) => comp.painPoints.includes(pain));

      return matchesSearch && matchesPrice && matchesAudience && matchesPainPoints;
    });
  }, [searchTerm, selectedPriceRange, selectedAudiences, selectedPainPoints]);

  const handleAudienceChange = (audience: string) => {
    setSelectedAudiences((prev) =>
      prev.includes(audience) ? prev.filter((a) => a !== audience) : [...prev, audience]
    );
  };

  const handlePainPointChange = (painPoint: string) => {
    setSelectedPainPoints((prev) =>
      prev.includes(painPoint) ? prev.filter((p) => p !== painPoint) : [...prev, painPoint]
    );
  };

  const handleDownloadReport = async () => {
    setIsGeneratingPDF(true);
    try {
      const result = await generateReportMutation.mutateAsync({
        competitors: filteredCompetitors,
        filters: {
          searchTerm,
          priceRange: selectedPriceRange,
          audiences: selectedAudiences,
          painPoints: selectedPainPoints,
        },
      });

      const binaryString = atob(result.pdfBase64);
      const bytes = new Uint8Array(binaryString.length);
      for (let i = 0; i < binaryString.length; i++) {
        bytes[i] = binaryString.charCodeAt(i);
      }
      const blob = new Blob([bytes], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `AI-Writing-Tools-Report-${new Date().toISOString().split('T')[0]}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      toast.success("Report downloaded successfully!");
    } catch (error) {
      console.error("Failed to generate report:", error);
      toast.error("Failed to generate report. Please try again.");
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.4 },
    },
    hover: {
      y: -8,
      boxShadow: "0 20px 40px rgba(14, 165, 165, 0.15)",
      transition: { duration: 0.3 },
    },
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <motion.header
        className="sticky top-0 z-50 border-b border-border bg-card/95 backdrop-blur-sm"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="container py-4">
          <div className="flex items-center justify-between mb-4">
            <motion.div className="flex items-center gap-3" whileHover={{ scale: 1.02 }}>
              <motion.img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663764013663/4qhjWgWUZmUHgDT5ZdDpr7/logo-icon-dsYDTMGb9D2hMhW4VH7qEi.webp"
                alt="Logo"
                className="w-8 h-8"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              />
              <h1 className="text-2xl font-bold text-primary">AI Writing Tools</h1>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                onClick={handleDownloadReport}
                disabled={isGeneratingPDF}
                className="gap-2"
                variant="outline"
              >
                <Download className="w-4 h-4" />
                {isGeneratingPDF ? "Generating..." : "Download Report"}
              </Button>
            </motion.div>
          </div>
          <motion.p className="text-muted-foreground" variants={itemVariants}>
            Find your perfect AI writing tool with our comprehensive market analysis and competitor comparison.
          </motion.p>
        </div>
      </motion.header>

      {/* Hero Section */}
      <motion.section
        className="relative py-12 overflow-hidden"
        style={{
          backgroundImage:
            "url(https://d2xsxph8kpxj0f.cloudfront.net/310519663764013663/4qhjWgWUZmUHgDT5ZdDpr7/hero-background-mToXgWKkzNzUB5oQZVCEbj.webp)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <motion.div className="container relative z-10" variants={containerVariants} initial="hidden" animate="visible">
          <motion.div className="max-w-2xl" variants={itemVariants}>
            <motion.h2
              className="text-4xl font-bold text-white mb-4"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Make Data-Driven Decisions
            </motion.h2>
            <motion.p
              className="text-lg text-white/90 mb-6"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              Explore the top 10 AI writing tools, compare pricing, features, and customer pain points to find the best solution for your needs.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button size="lg" className="bg-accent hover:bg-accent/90">
                Start Analyzing
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Stats Section */}
      <motion.section
        className="container py-12"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
      >
        <motion.h2
          className="text-2xl font-bold text-primary mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Market Overview
        </motion.h2>
        <AnimatedStats
          stats={[
            { label: "Tools Analyzed", value: 10, icon: <BarChart3 className="w-6 h-6" /> },
            { label: "Avg Rating", value: 4, suffix: "/5", icon: <TrendingUp className="w-6 h-6" /> },
            { label: "Price Range", value: 60, suffix: "/mo", icon: <Target className="w-6 h-6" /> },
            { label: "Market Gaps", value: 3, icon: <Zap className="w-6 h-6" /> },
          ]}
        />
      </motion.section>

      {/* Dashboard Layout */}
      <div className="flex min-h-[calc(100vh-400px)]">
        {/* Sidebar */}
        <DashboardSidebar
          onPriceRangeChange={setSelectedPriceRange}
          onAudienceChange={handleAudienceChange}
          onPainPointChange={handlePainPointChange}
          selectedPriceRange={selectedPriceRange}
          selectedAudiences={selectedAudiences}
          selectedPainPoints={selectedPainPoints}
        />

        {/* Main Content */}
        <main className="flex-1 p-8">
          {/* Search and Controls */}
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex gap-4 items-center mb-4">
              <motion.div className="flex-1 relative" whileFocus={{ scale: 1.02 }}>
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  placeholder="Search tools by name or feature..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 h-12 text-base"
                />
              </motion.div>
              <motion.div className="flex gap-2" whileHover={{ scale: 1.05 }}>
                <Button
                  variant={viewMode === "grid" ? "default" : "outline"}
                  size="icon"
                  onClick={() => setViewMode("grid")}
                  className="w-10 h-10"
                >
                  <Grid3x3 className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "outline"}
                  size="icon"
                  onClick={() => setViewMode("list")}
                  className="w-10 h-10"
                >
                  <BarChart3 className="w-4 h-4" />
                </Button>
              </motion.div>
            </div>
            <div className="flex gap-2 items-center">
              <p className="text-sm font-semibold text-foreground">
                {filteredCompetitors.length} tool{filteredCompetitors.length !== 1 ? "s" : ""} found
              </p>
              {(selectedPriceRange || selectedAudiences.length > 0 || selectedPainPoints.length > 0) && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setSelectedPriceRange("");
                    setSelectedAudiences([]);
                    setSelectedPainPoints([]);
                  }}
                  className="text-accent"
                >
                  Clear filters
                </Button>
              )}
            </div>
          </motion.div>

          {/* Tabs */}
          <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8">
              <TabsTrigger value="competitors">Competitors</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
              <TabsTrigger value="insights">Insights</TabsTrigger>
            </TabsList>

            {/* Competitors Tab */}
            <TabsContent value="competitors">
              {viewMode === "grid" ? (
                <motion.div
                  className="grid grid-cols-1 lg:grid-cols-2 gap-6"
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                >
                  {filteredCompetitors.map((competitor) => (
                    <motion.div
                      key={competitor.id}
                      variants={cardVariants}
                      whileHover="hover"
                      layoutId={`competitor-${competitor.id}`}
                    >
                      <Card className="overflow-hidden h-full">
                        <div className="p-6">
                          <div className="flex items-start justify-between mb-3">
                            <h3 className="text-lg font-bold text-primary flex-1">{competitor.name}</h3>
                            <motion.div
                              className="text-right"
                              whileHover={{ scale: 1.1 }}
                              transition={{ duration: 0.2 }}
                            >
                              <div className="text-2xl font-bold text-accent">{competitor.rating}</div>
                              <div className="text-xs text-muted-foreground">rating</div>
                            </motion.div>
                          </div>

                          <div className="mb-4 flex gap-2 flex-wrap">
                            <Badge variant="outline" className="bg-accent/10 text-accent border-accent">
                              {competitor.pricing}
                            </Badge>
                          </div>

                          <div className="mb-4">
                            <p className="text-xs font-semibold text-muted-foreground mb-2">TARGET AUDIENCE</p>
                            <div className="flex flex-wrap gap-1">
                              {competitor.audience.map((aud, idx) => (
                                <Badge key={idx} variant="secondary" className="text-xs">
                                  {aud}
                                </Badge>
                              ))}
                            </div>
                          </div>

                          <div className="mb-4">
                            <p className="text-xs font-semibold text-muted-foreground mb-2">KEY FEATURES</p>
                            <ul className="space-y-1">
                              {competitor.features.slice(0, 3).map((feature, idx) => (
                                <motion.li
                                  key={idx}
                                  className="text-sm text-foreground flex items-start gap-2"
                                  initial={{ opacity: 0, x: -10 }}
                                  whileInView={{ opacity: 1, x: 0 }}
                                  transition={{ delay: idx * 0.1 }}
                                  viewport={{ once: true }}
                                >
                                  <span className="text-accent mt-0.5">✓</span>
                                  <span>{feature}</span>
                                </motion.li>
                              ))}
                            </ul>
                          </div>

                          {competitor.painPoints.length > 0 && (
                            <div className="mb-4 p-3 bg-red-50 rounded-lg">
                              <p className="text-xs font-semibold text-red-900 mb-1">PAIN POINTS</p>
                              <ul className="space-y-1">
                                {competitor.painPoints.map((pain, idx) => (
                                  <li key={idx} className="text-xs text-red-800 flex items-start gap-2">
                                    <span>•</span>
                                    <span>{pain}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          <div className="p-3 bg-green-50 rounded-lg">
                            <p className="text-xs font-semibold text-green-900">STRENGTH</p>
                            <p className="text-xs text-green-800">{competitor.strengths}</p>
                          </div>
                        </div>
                      </Card>
                    </motion.div>
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  className="space-y-3"
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                >
                  {filteredCompetitors.map((competitor) => (
                    <motion.div key={competitor.id} variants={cardVariants} whileHover="hover">
                      <Card className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <h3 className="font-bold text-primary">{competitor.name}</h3>
                            <p className="text-sm text-muted-foreground">{competitor.strengths}</p>
                          </div>
                          <div className="flex items-center gap-6">
                            <div className="text-right">
                              <Badge className="bg-accent/10 text-accent border-accent">
                                {competitor.pricing}
                              </Badge>
                            </div>
                            <div className="text-right">
                              <div className="text-xl font-bold text-accent">{competitor.rating}</div>
                              <div className="text-xs text-muted-foreground">rating</div>
                            </div>
                          </div>
                        </div>
                      </Card>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </TabsContent>

            {/* Analytics Tab */}
            <TabsContent value="analytics">
              <CompetitorChart
                competitors={filteredCompetitors.map((c) => ({
                  name: c.name,
                  rating: c.rating,
                  painPointCount: c.painPoints.length,
                }))}
              />
            </TabsContent>

            {/* Insights Tab */}
            <TabsContent value="insights">
              <motion.div
                className="space-y-6"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                <motion.div variants={itemVariants}>
                  <Card className="p-6 border-2 border-accent">
                    <h3 className="text-lg font-bold text-accent mb-3 flex items-center gap-2">
                      <AlertCircle className="w-5 h-5" />
                      Top 3 Recurring Pain Points
                    </h3>
                    <ol className="space-y-3">
                      <li className="flex gap-3">
                        <span className="font-bold text-accent">1.</span>
                        <span className="text-foreground"><strong>Deceptive Billing:</strong> Users report forced service suspensions and unexpected auto-renewals.</span>
                      </li>
                      <li className="flex gap-3">
                        <span className="font-bold text-accent">2.</span>
                        <span className="text-foreground"><strong>Superficial Output:</strong> Generated content feels generic and requires heavy manual editing.</span>
                      </li>
                      <li className="flex gap-3">
                        <span className="font-bold text-accent">3.</span>
                        <span className="text-foreground"><strong>Poor Support:</strong> Unresponsive customer service and inability to reach human support.</span>
                      </li>
                    </ol>
                  </Card>
                </motion.div>

                <motion.div variants={itemVariants}>
                  <Card className="p-6 bg-gradient-to-br from-blue-50 to-cyan-50">
                    <h3 className="text-lg font-bold text-primary mb-3 flex items-center gap-2">
                      <Shield className="w-5 h-5" />
                      The Trust Gap
                    </h3>
                    <p className="text-foreground">
                      Competitors like Jasper and Copy.ai have burned bridges with aggressive retention tactics. A brand built on extreme transparency and ease of exit will attract disillusioned users.
                    </p>
                  </Card>
                </motion.div>

                <motion.div variants={itemVariants}>
                  <Card className="p-6 bg-gradient-to-br from-amber-50 to-orange-50">
                    <h3 className="text-lg font-bold text-primary mb-3 flex items-center gap-2">
                      <Zap className="w-5 h-5" />
                      The Quality Ceiling
                    </h3>
                    <p className="text-foreground">
                      Most tools are stuck at "B-grade" content. There is a clear gap for premium content with real-time research integration for truly authoritative output.
                    </p>
                  </Card>
                </motion.div>

                <motion.div variants={itemVariants}>
                  <Card className="p-6 bg-gradient-to-br from-green-50 to-emerald-50">
                    <h3 className="text-lg font-bold text-primary mb-3 flex items-center gap-2">
                      <Lightbulb className="w-5 h-5" />
                      The Workflow Integration Gap
                    </h3>
                    <p className="text-foreground">
                      Deep integration into existing CMS, Slack, and project management tools is still maturing and represents a significant opportunity for differentiation.
                    </p>
                  </Card>
                </motion.div>
              </motion.div>
            </TabsContent>
          </Tabs>
        </main>
      </div>

      {/* Footer */}
      <motion.footer
        className="border-t border-border bg-card py-8 mt-12"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <motion.div variants={itemVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <h4 className="font-bold text-primary mb-3">About This Analysis</h4>
              <p className="text-sm text-muted-foreground">
                Comprehensive market research based on competitor analysis, customer reviews from G2 and Trustpilot, and SWOT analysis.
              </p>
            </motion.div>
            <motion.div variants={itemVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <h4 className="font-bold text-primary mb-3">Data Sources</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Trustpilot customer reviews</li>
                <li>• G2 ratings and feedback</li>
                <li>• Official pricing pages</li>
                <li>• Market research reports</li>
              </ul>
            </motion.div>
            <motion.div variants={itemVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <h4 className="font-bold text-primary mb-3">Last Updated</h4>
              <p className="text-sm text-muted-foreground">June 2026</p>
              <p className="text-sm text-muted-foreground mt-2">
                This analysis is based on publicly available information and may not reflect real-time changes.
              </p>
            </motion.div>
          </div>
          <div className="border-t border-border pt-6 text-center text-sm text-muted-foreground">
            <p>© 2026 AI Writing Tools Comparison. Market analysis and research.</p>
          </div>
        </div>
      </motion.footer>
    </div>
  );
}
