import { describe, expect, it } from "vitest";

import {
  authRequestSchema,
  createMovementSchema,
  createProductSchema,
  onboardingSchema,
  waitlistSchema,
} from "@/lib/validators";

describe("validators", () => {
  it("accepts valid waitlist payload", () => {
    const result = waitlistSchema.safeParse({
      fullName: "Carla Ribeiro",
      businessName: "Closet da Carla",
      email: "carla@example.com",
      whatsapp: "(71) 99999-9999",
      niche: "sacoleira",
    });

    expect(result.success).toBe(true);
  });

  it("requires valid auth email", () => {
    expect(authRequestSchema.safeParse({ email: "Invlido" }).success).toBe(
      false,
    );
  });

  it("requires onboarding fields", () => {
    expect(
      onboardingSchema.safeParse({ ownerName: "", businessName: "" }).success,
    ).toBe(false);
  });

  it("requires product name and stock fields", () => {
    expect(
      createProductSchema.safeParse({
        name: "Vestido",
        sku: "ABC-1",
        category: "Moda",
        unitLabel: "un",
        minStock: 2,
        initialStock: 10,
      }).success,
    ).toBe(true);
  });

  it("rejects zero quantity for stock-out movements", () => {
    const result = createMovementSchema.safeParse({
      productId: "72f1f1b6-c1bb-4aca-8482-b8ec793927f6",
      type: "out",
      quantity: 0,
      note: "",
      occurredAt: "2026-03-06T09:00",
      returnTo: "/products/x",
    });

    expect(result.success).toBe(false);
  });
});
