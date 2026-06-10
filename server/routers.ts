import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { createFeedback, getAllFeedbacks } from "./db";
import type { InsertFeedback } from "../drizzle/schema";
import { notifyOwner } from "./_core/notification";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  feedback: router({
    submit: publicProcedure
      .input(
        z.object({
          name: z.string().min(1, "Name is required").max(255),
          email: z.string().email("Invalid email"),
          rating: z.number().int().min(1).max(5),
          comments: z.string().max(5000).optional(),
        })
      )
      .mutation(async ({ input }) => {
        try {
          const result = await createFeedback({
            name: input.name,
            email: input.email,
            rating: input.rating,
            comments: input.comments || null,
          });

          // Send notification to owner
          await notifyOwner({
            title: "Nouveau feedback Walili",
            content: `${input.name} (${input.email}) a laissé un feedback avec une note de ${input.rating}/5.\n\nCommentaire: ${input.comments || "Aucun commentaire"}`,
          });

          return { success: true };
        } catch (error) {
          console.error("Failed to submit feedback:", error);
          throw error;
        }
      }),
    list: publicProcedure.query(async () => {
      return await getAllFeedbacks();
    }),
  }),
});

export type AppRouter = typeof appRouter;
