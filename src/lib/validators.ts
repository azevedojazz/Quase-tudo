import { z } from "zod";

import type { ActionState } from "@/lib/types";

const optionalTrimmedString = (max?: number) => {
  let schema = z.string().trim();
  if (max) schema = schema.max(max);
  return schema
    .optional()
    .or(z.literal(""))
    .transform((val) => (val === "" ? undefined : val));
};

const integerField = z.preprocess(
  (val) => (val === "" ? undefined : Number(val)),
  z
    .number()
    .int("Use apenas números inteiros.")
    .min(0, "O valor não pode ser negativo.")
    .max(999999, "Valor muito alto."),
);

export const loginSchema = z.object({
  email: z.string().email("E-mail inválido."),
});

export const authRequestSchema = loginSchema;

export const waitlistSchema = z.object({
  fullName: z.string().trim().min(2, "Nome muito curto."),
  businessName: z.string().trim().min(2, "Nome da empresa muito curto."),
  email: z.string().email("E-mail inválido."),
  whatsapp: z.string().trim().optional(),
  niche: z.string().trim().optional(),
});

export const onboardingSchema = z.object({
  businessName: z.string().trim().min(3, "Mínimo 3 caracteres."),
  ownerName: z.string().trim().min(3, "Mínimo 3 caracteres."),
});

export const productSchema = z.object({
  name: z.string().trim().min(2, "O nome deve ter pelo menos 2 caracteres."),
  sku: optionalTrimmedString(50),
  category: optionalTrimmedString(40),
  unitLabel: z
    .string()
    .trim()
    .transform((val) => (val === "" ? "un" : val)),
  minStock: integerField,
  initialStock: integerField.optional(),
  photo: z.any().optional(),
});

export const createProductSchema = productSchema;

export const updateProductSchema = z.object({
  productId: z.uuid("ID do produto inválido."),
  name: z.string().trim().min(2, "O nome deve ter pelo menos 2 caracteres."),
  sku: optionalTrimmedString(50),
  category: optionalTrimmedString(40),
  unitLabel: z
    .string()
    .trim()
    .transform((val) => (val === "" ? "un" : val)),
  minStock: integerField,
  isActive: z.coerce.boolean(),
});

export const movementTypeSchema = z.enum(["in", "out", "adjustment"]);

export const createMovementSchema = z
  .object({
    productId: z.uuid("Produto Inválido."),
    type: movementTypeSchema,
    quantity: integerField,
    note: optionalTrimmedString(240),
    occurredAt: z
      .string()
      .trim()
      .optional()
      .refine(
        (value) => !value || !Number.isNaN(new Date(value).getTime()),
        "Use uma data válida.",
      ),
    returnTo: z.string().trim().optional(),
  })
  .superRefine((data, ctx) => {
    // Force casting for older TS inference if needed
    const quantity = data.quantity as number;
    if ((data.type === "in" || data.type === "out") && quantity < 1) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["quantity"],
        message: "Use uma quantidade maior que zero.",
      });
    }
  });

export function getValidationActionState(error: z.ZodError): ActionState {
  return {
    status: "error",
    message: "Revise os campos destacados.",
    fieldErrors: error.flatten().fieldErrors,
  };
}
