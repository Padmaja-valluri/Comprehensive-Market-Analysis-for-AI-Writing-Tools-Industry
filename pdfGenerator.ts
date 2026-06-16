import { PDFDocument, rgb } from "pdf-lib";

interface Competitor {
  id: number;
  name: string;
  pricing: string;
  priceRange: string;
  audience: string[];
  features: string[];
  painPoints: string[];
  strengths: string;
  rating: number;
}

interface Filters {
  searchTerm?: string;
  priceRange?: string;
  audiences?: string[];
  painPoints?: string[];
}

export async function generatePDFReport(
  competitors: Competitor[],
  filters: Filters
): Promise<string> {
  // Using pdf-lib to create a PDF
  const pdfDoc = await PDFDocument.create();
  let page = pdfDoc.addPage([595, 842]); // A4 size
  const { width, height } = page.getSize();

  const fontSize = 11;
  const titleFontSize = 20;
  const headingFontSize = 14;
  const margin = 40;
  let yPosition = height - margin;

  // Helper function to draw text with page wrapping
  const drawText = (text: string, size: number, isBold: boolean = false, color = rgb(0, 0, 0)) => {
    if (yPosition < margin + 20) {
      page = pdfDoc.addPage([595, 842]);
      yPosition = page.getHeight() - margin;
    }

    page.drawText(text, {
      x: margin,
      y: yPosition,
      size,
      color,
    });

    yPosition -= size + 6;
  };

  // Title
  drawText("AI Writing Tools Comparison Report", titleFontSize, true, rgb(0.12, 0.23, 0.37));
  yPosition -= 8;

  // Date
  drawText(`Generated: ${new Date().toLocaleDateString()}`, fontSize);
  yPosition -= 12;

  // Filters Summary
  if (filters.searchTerm || filters.priceRange || filters.audiences?.length || filters.painPoints?.length) {
    drawText("Applied Filters:", headingFontSize, true);
    if (filters.searchTerm) {
      drawText(`• Search: ${filters.searchTerm}`, fontSize);
    }
    if (filters.priceRange) {
      drawText(`• Price Range: ${filters.priceRange}`, fontSize);
    }
    if (filters.audiences?.length) {
      drawText(`• Audiences: ${filters.audiences.join(", ")}`, fontSize);
    }
    if (filters.painPoints?.length) {
      drawText(`• Pain Points: ${filters.painPoints.join(", ")}`, fontSize);
    }
    yPosition -= 10;
  }

  // Competitors Section
  drawText("Competitors Overview", headingFontSize, true, rgb(0.12, 0.23, 0.37));
  yPosition -= 8;

  competitors.forEach((competitor, index) => {
    // Competitor name and rating
    drawText(`${index + 1}. ${competitor.name} (Rating: ${competitor.rating}/5)`, fontSize, true);
    drawText(`Pricing: ${competitor.pricing}`, fontSize);
    drawText(`Target Audience: ${competitor.audience.join(", ")}`, fontSize);

    // Features
    drawText("Key Features:", fontSize, true);
    competitor.features.slice(0, 3).forEach((feature) => {
      drawText(`  • ${feature}`, fontSize);
    });

    // Pain Points
    if (competitor.painPoints.length > 0) {
      drawText("Pain Points:", fontSize, true);
      competitor.painPoints.forEach((pain) => {
        drawText(`  • ${pain}`, fontSize);
      });
    }

    // Strength
    drawText(`Strength: ${competitor.strengths}`, fontSize);
    yPosition -= 8;
  });

  // SWOT Analysis Section
  yPosition -= 8;
  drawText("SWOT Analysis", headingFontSize, true, rgb(0.12, 0.23, 0.37));
  yPosition -= 6;

  // Strengths
  drawText("Strengths", fontSize, true, rgb(0.13, 0.55, 0.13));
  drawText("• Latest LLM integration capabilities", fontSize);
  drawText("• Lean operational structure for competitive pricing", fontSize);
  drawText("• Opportunity for niche market focus", fontSize);
  yPosition -= 8;

  // Weaknesses
  drawText("Weaknesses", fontSize, true, rgb(0.86, 0.08, 0.24));
  drawText("• Low brand awareness vs established players", fontSize);
  drawText("• Limited proprietary user interaction data", fontSize);
  drawText("• Resource constraints for support and development", fontSize);
  yPosition -= 8;

  // Opportunities
  drawText("Opportunities", fontSize, true, rgb(0.72, 0.53, 0.04));
  drawText("• Transparent, ethical billing practices", fontSize);
  drawText("• Deep-work content generation with research", fontSize);
  drawText("• Superior human-centric customer support", fontSize);
  drawText("• Data sovereignty and enhanced security", fontSize);
  yPosition -= 8;

  // Threats
  drawText("Threats", fontSize, true, rgb(0.10, 0.10, 0.44));
  drawText("• Direct competition from LLM providers", fontSize);
  drawText("• Market saturation with high CAC", fontSize);
  drawText("• Rapid technological obsolescence", fontSize);
  yPosition -= 12;

  // Key Insights
  drawText("Key Insights", headingFontSize, true, rgb(0.12, 0.23, 0.37));
  yPosition -= 6;

  drawText("Top 3 Recurring Pain Points:", fontSize, true);
  drawText("1. Deceptive Billing: Users report forced service suspensions and unexpected auto-renewals.", fontSize);
  drawText("2. Superficial Output: Generated content feels generic and requires heavy manual editing.", fontSize);
  drawText("3. Poor Support: Unresponsive customer service and inability to reach human support.", fontSize);
  yPosition -= 10;

  drawText("Market Gaps:", fontSize, true);
  drawText("• The Trust Gap: Opportunity for transparent, ethical billing practices", fontSize);
  drawText("• The Quality Ceiling: Gap for premium content with real-time research integration", fontSize);
  drawText("• The Workflow Integration Gap: Deep integration with CMS, Slack, and project tools", fontSize);

  // Convert to base64
  const pdfBytes = await pdfDoc.save();
  const pdfBase64 = Buffer.from(pdfBytes).toString("base64");

  return pdfBase64;
}
