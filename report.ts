import { publicProcedure, router } from "../_core/trpc";
import { z } from "zod";
import { generatePDFReport } from "../services/pdfGenerator";

const CompetitorSchema = z.object({
  id: z.number(),
  name: z.string(),
  pricing: z.string(),
  priceRange: z.string(),
  audience: z.array(z.string()),
  features: z.array(z.string()),
  painPoints: z.array(z.string()),
  strengths: z.string(),
  rating: z.number(),
});

const FiltersSchema = z.object({
  searchTerm: z.string().optional(),
  priceRange: z.string().optional(),
  audiences: z.array(z.string()).optional(),
  painPoints: z.array(z.string()).optional(),
});

export const reportRouter = router({
  generatePDF: publicProcedure
    .input(
      z.object({
        competitors: z.array(CompetitorSchema),
        filters: FiltersSchema,
      })
    )
    .mutation(async ({ input }) => {
      try {
        const pdfBase64 = await generatePDFReport(input.competitors, input.filters);
        return { pdfBase64 };
      } catch (error) {
        console.error("PDF generation error:", error);
        throw new Error("Failed to generate PDF report");
      }
    }),
});
