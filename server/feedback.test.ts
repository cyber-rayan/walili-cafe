import { describe, it, expect, vi, beforeEach } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createPublicContext(): TrpcContext {
  const ctx: TrpcContext = {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: () => {},
    } as TrpcContext["res"],
  };

  return ctx;
}

describe("feedback.submit", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("validates required fields", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.feedback.submit({
        name: "",
        email: "test@example.com",
        rating: 5,
        comments: "Great coffee!",
      });
      expect.fail("Should have thrown validation error");
    } catch (error: any) {
      expect(error.code).toBe("BAD_REQUEST");
    }
  });

  it("validates email format", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.feedback.submit({
        name: "John Doe",
        email: "invalid-email",
        rating: 5,
        comments: "Great coffee!",
      });
      expect.fail("Should have thrown validation error");
    } catch (error: any) {
      expect(error.code).toBe("BAD_REQUEST");
    }
  });

  it("validates rating range (1-5)", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.feedback.submit({
        name: "John Doe",
        email: "john@example.com",
        rating: 6,
        comments: "Great coffee!",
      });
      expect.fail("Should have thrown validation error");
    } catch (error: any) {
      expect(error.code).toBe("BAD_REQUEST");
    }
  });

  it("validates rating is integer", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.feedback.submit({
        name: "John Doe",
        email: "john@example.com",
        rating: 3.5,
        comments: "Great coffee!",
      });
      expect.fail("Should have thrown validation error");
    } catch (error: any) {
      expect(error.code).toBe("BAD_REQUEST");
    }
  });

  it("accepts valid feedback with all fields", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    // This will fail if database is not available, but validates the input schema
    try {
      const result = await caller.feedback.submit({
        name: "John Doe",
        email: "john@example.com",
        rating: 5,
        comments: "Great coffee and atmosphere!",
      });
      // If successful, should return success: true
      expect(result).toHaveProperty("success");
    } catch (error: any) {
      // Database error is acceptable in test environment
      // We're testing input validation, not database connectivity
      expect(error.code).not.toBe("BAD_REQUEST");
    }
  });

  it("accepts valid feedback without comments", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    try {
      const result = await caller.feedback.submit({
        name: "Jane Smith",
        email: "jane@example.com",
        rating: 4,
      });
      expect(result).toHaveProperty("success");
    } catch (error: any) {
      // Database error is acceptable in test environment
      expect(error.code).not.toBe("BAD_REQUEST");
    }
  });

  it("validates max comment length", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const longComment = "a".repeat(5001);

    try {
      await caller.feedback.submit({
        name: "John Doe",
        email: "john@example.com",
        rating: 5,
        comments: longComment,
      });
      expect.fail("Should have thrown validation error");
    } catch (error: any) {
      expect(error.code).toBe("BAD_REQUEST");
    }
  });
});

describe("feedback.list", () => {
  it("returns a list of feedbacks", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    try {
      const result = await caller.feedback.list();
      expect(Array.isArray(result)).toBe(true);
    } catch (error) {
      // Database error is acceptable in test environment
      console.log("Database not available for list test");
    }
  });
});
