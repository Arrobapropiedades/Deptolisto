import { z } from "zod";
import { publicProcedure, router } from "../_core/trpc";
import { createLead, createQuote, getAllLeads } from "../db";

export const leadsRouter = router({
  // Crear un nuevo lead
  create: publicProcedure
    .input(
      z.object({
        clientType: z.enum(["owner", "broker", "tenant", "admin"]),
        name: z.string().min(2),
        email: z.string().email(),
        phone: z.string().min(8),
        address: z.string().min(5),
        preferredDate: z.date().optional(),
        preferredTime: z.string().optional(),
        notes: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      try {
        const lead = await createLead({
          ...input,
          status: "new",
          source: "landing_page",
        });
        return { success: true, lead };
      } catch (error) {
        console.error("[Leads] Error creating lead:", error);
        throw error;
      }
    }),

  // Crear una cotización
  createQuote: publicProcedure
    .input(
      z.object({
        leadId: z.number(),
        departmentType: z.enum(["studio", "1bed", "2bed", "3bed", "4bed"]),
        serviceType: z.enum(["standard", "deep", "premium"]),
        includePhotos: z.boolean().default(false),
        includeStaging: z.boolean().default(false),
        basePrice: z.number().positive(),
        totalPrice: z.number().positive(),
      })
    )
    .mutation(async ({ input }) => {
      try {
        const quote = await createQuote({
          ...input,
          includePhotos: input.includePhotos ? 1 : 0,
          includeStaging: input.includeStaging ? 1 : 0,
          currency: "CLP",
          expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        });
        return { success: true, quote };
      } catch (error) {
        console.error("[Leads] Error creating quote:", error);
        throw error;
      }
    }),

  // Obtener todos los leads (solo para admin)
  getAll: publicProcedure.query(async () => {
    try {
      const leads = await getAllLeads();
      return leads;
    } catch (error) {
      console.error("[Leads] Error fetching leads:", error);
      throw error;
    }
  }),
});
