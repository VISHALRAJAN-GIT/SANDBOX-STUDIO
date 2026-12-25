import { COOKIE_NAME } from "@shared/const";
import { z } from "zod";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { getDb } from "./db";
import { auditRequests, estimatorRequests, inquiries, newsletterSubscribers } from "../drizzle/schema";

async function insert(table: any, values: any) {
  const db = await getDb();
  if (!db) throw new Error("Database is not available right now. Please try again or email us directly.");
  await db.insert(table).values(values);
}

const email = z.string().trim().email().max(320);
const phone = z.string().trim().min(7).max(40);

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query((opts) => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),

  leads: router({
    submitInquiry: publicProcedure
      .input(
        z.object({
          name: z.string().trim().min(2).max(160),
          email,
          phone,
          business: z.string().trim().max(200).optional().or(z.literal("")),
          projectType: z.string().trim().min(1).max(80),
          budget: z.string().trim().max(80).optional().or(z.literal("")),
          timeline: z.string().trim().max(80).optional().or(z.literal("")),
          description: z.string().trim().min(10).max(4000),
          website: z.string().max(200).optional(),
        }),
      )
      .mutation(async ({ input }) => {
        if (input.website) return { success: true as const };
        await insert(inquiries, {
          name: input.name,
          email: input.email,
          phone: input.phone,
          business: input.business || null,
          projectType: input.projectType,
          budget: input.budget || null,
          timeline: input.timeline || null,
          description: input.description,
          source: "contact",
        });
        return { success: true as const };
      }),

    submitEstimator: publicProcedure
      .input(
        z.object({
          name: z.string().trim().min(2).max(160),
          email,
          phone: phone.optional().or(z.literal("")),
          projectType: z.string().trim().min(1).max(80),
          pages: z.string().trim().min(1).max(80),
          features: z.array(z.string().max(120)).max(30),
          integrations: z.array(z.string().max(120)).max(30),
          designLevel: z.string().trim().min(1).max(80),
          timeline: z.string().trim().min(1).max(80),
          budget: z.string().trim().max(80).optional().or(z.literal("")),
          estimateLow: z.number().int().min(0).max(100_000_000),
          estimateHigh: z.number().int().min(0).max(100_000_000),
          website: z.string().max(200).optional(),
        }),
      )
      .mutation(async ({ input }) => {
        if (input.website) return { success: true as const };
        await insert(estimatorRequests, {
          name: input.name,
          email: input.email,
          phone: input.phone || null,
          projectType: input.projectType,
          pages: input.pages,
          features: input.features.join(", "),
          integrations: input.integrations.join(", "),
          designLevel: input.designLevel,
          timeline: input.timeline,
          budget: input.budget || null,
          estimateLow: input.estimateLow,
          estimateHigh: input.estimateHigh,
        });
        return { success: true as const };
      }),

    submitSeoAudit: publicProcedure
      .input(
        z.object({
          websiteUrl: z.string().trim().min(4).max(500),
          email,
          phone,
          location: z.string().trim().max(200).optional().or(z.literal("")),
          keywords: z.string().trim().max(1000).optional().or(z.literal("")),
          website: z.string().max(200).optional(),
        }),
      )
      .mutation(async ({ input }) => {
        if (input.website) return { success: true as const };
        await insert(auditRequests, {
          kind: "seo",
          email: input.email,
          phone: input.phone,
          websiteUrl: input.websiteUrl,
          location: input.location || null,
          keywords: input.keywords || null,
        });
        return { success: true as const };
      }),

    submitAutomationAudit: publicProcedure
      .input(
        z.object({
          name: z.string().trim().min(2).max(160),
          email,
          phone,
          tools: z.string().trim().max(1000).optional().or(z.literal("")),
          challenges: z.string().trim().min(10).max(4000),
          website: z.string().max(200).optional(),
        }),
      )
      .mutation(async ({ input }) => {
        if (input.website) return { success: true as const };
        await insert(auditRequests, {
          kind: "automation",
          name: input.name,
          email: input.email,
          phone: input.phone,
          tools: input.tools || null,
          challenges: input.challenges,
        });
        return { success: true as const };
      }),

    subscribeNewsletter: publicProcedure
      .input(z.object({ email }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error("Database is not available right now. Please try again later.");
        try {
          await db.insert(newsletterSubscribers).values({ email: input.email });
        } catch {
          // duplicate subscription — treat as success
        }
        return { success: true as const };
      }),
  }),
});

export type AppRouter = typeof appRouter;
