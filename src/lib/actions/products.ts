"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { requireOrganization } from "@/lib/auth";
import { trackActivationEvent } from "@/lib/events";
import { isSupabaseConfigured } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";
import type { Database } from "@/lib/supabase/types";
import type { ActionState } from "@/lib/types";
import { buildStorageFilePath } from "@/lib/utils";
import {
  createProductSchema,
  getValidationActionState,
  updateProductSchema,
} from "@/lib/validators";

const MAX_PHOTO_SIZE_BYTES = 4 * 1024 * 1024;

async function uploadPhotoIfProvided(userId: string, file: File | null) {
  if (!file || file.size === 0) {
    return { photoPath: null as string | null, error: null as string | null };
  }

  if (!file.type.startsWith("image/")) {
    return { photoPath: null, error: "Envie apenas imagens JPG, PNG ou WEBP." };
  }

  if (file.size > MAX_PHOTO_SIZE_BYTES) {
    return { photoPath: null, error: "A imagem deve ter at 4 MB." };
  }

  const photoPath = buildStorageFilePath(userId, file.name || "produto.jpg");
  const supabase = await createClient();
  const { error } = await supabase.storage
    .from("product-images")
    .upload(photoPath, file, {
      cacheControl: "3600",
      upsert: false,
      contentType: file.type,
    });

  if (error) {
    return { photoPath: null, error: error.message };
  }

  return { photoPath, error: null };
}

export async function createProductAction(
  _previousstate: ActionState,
  formData: FormData,
): Promise<ActionState> {
  if (!isSupabaseConfigured()) {
    return {
      status: "error",
      message: "Configure o Supabase antes de cadastrar produtos.",
    };
  }

  const session = await requireOrganization();
  if (!session.configured || !session.user || !session.organization) {
    return {
      status: "error",
      message: "Sesso Invlida.",
    };
  }

  const parsed = createProductSchema.safeParse({
    name: formData.get("name"),
    sku: formData.get("sku"),
    category: formData.get("category"),
    unitLabel: formData.get("unitLabel"),
    minStock: formData.get("minStock"),
    initialStock: formData.get("initialStock"),
  });

  if (!parsed.success) {
    return getValidationActionState(parsed.error);
  }

  const photo = formData.get("photo");
  const { photoPath, error: photoError } = await uploadPhotoIfProvided(
    session.user.id,
    photo instanceof File ? photo : null,
  );

  if (photoError) {
    return {
      status: "error",
      message: photoError,
    };
  }

  const supabase = await createClient();
  const { data: product, error } = await supabase
    .from("products")
    .insert({
      organization_id: session.organization.id,
      name: parsed.data.name,
      sku: parsed.data.sku ?? null,
      category: parsed.data.category ?? null,
      unit_label: parsed.data.unitLabel,
      min_stock: parsed.data.minStock,
      current_stock: 0,
      photo_path: photoPath,
      is_active: true,
    })
    .select("id")
    .single();

  if (error || !product) {
    return {
      status: "error",
      message: error?.message ?? "No foi possvel cadastrar o produto.",
    };
  }

  if (parsed.data.initialStock && parsed.data.initialStock > 0) {
    const movementArgs: Database["public"]["Functions"]["create_stock_movement"]["Args"] =
      {
        p_product_id: product.id,
        p_type: "in",
        p_quantity: parsed.data.initialStock,
        p_note: "Estoque inicial",
        p_occurred_at: new Date().toISOString(),
      };
    const { error: movementError } = await supabase.rpc(
      "create_stock_movement",
      movementArgs as never,
    );

    if (movementError) {
      return {
        status: "error",
        message: movementError.message,
      };
    }
  }

  const [{ count: productCount }, { count: movementCount }] = await Promise.all(
    [
      supabase
        .from("products")
        .select("id", { count: "exact", head: true })
        .eq("organization_id", session.organization.id),
      supabase
        .from("stock_movements")
        .select("id", { count: "exact", head: true })
        .eq("organization_id", session.organization.id),
    ],
  );

  if (productCount === 1) {
    await trackActivationEvent(supabase, {
      userId: session.user.id,
      organizationId: session.organization.id,
      eventName: "first_product_added",
      metadata: {
        productId: product.id,
      },
    });
  }

  if (movementCount === 1) {
    await trackActivationEvent(supabase, {
      userId: session.user.id,
      organizationId: session.organization.id,
      eventName: "first_movement_logged",
      metadata: {
        productId: product.id,
      },
    });
  }

  revalidatePath("/dashboard");
  revalidatePath("/products");
  revalidatePath("/movements");
  redirect(`/products/${product.id}`);
}

export async function updateProductAction(
  _previousstate: ActionState,
  formData: FormData,
): Promise<ActionState> {
  if (!isSupabaseConfigured()) {
    return {
      status: "error",
      message: "Configure o Supabase antes de editar produtos.",
    };
  }

  const session = await requireOrganization();
  if (!session.configured || !session.user || !session.organization) {
    return {
      status: "error",
      message: "Sesso Invlida.",
    };
  }

  const parsed = updateProductSchema.safeParse({
    productId: formData.get("productId"),
    name: formData.get("name"),
    sku: formData.get("sku"),
    category: formData.get("category"),
    unitLabel: formData.get("unitLabel"),
    minStock: formData.get("minStock"),
    isActive: formData.get("isActive") === "on",
  });

  if (!parsed.success) {
    return getValidationActionState(parsed.error);
  }

  const supabase = await createClient();
  const { data: existingProduct } = await supabase
    .from("products")
    .select("photo_path")
    .eq("organization_id", session.organization.id)
    .eq("id", parsed.data.productId)
    .single();

  const photo = formData.get("photo");
  const { photoPath, error: photoError } = await uploadPhotoIfProvided(
    session.user.id,
    photo instanceof File ? photo : null,
  );

  if (photoError) {
    return {
      status: "error",
      message: photoError,
    };
  }

  const nextPhotoPath = photoPath ?? existingProduct?.photo_path ?? null;
  const { error } = await supabase
    .from("products")
    .update({
      name: parsed.data.name,
      sku: parsed.data.sku ?? null,
      category: parsed.data.category ?? null,
      unit_label: parsed.data.unitLabel,
      min_stock: parsed.data.minStock,
      is_active: parsed.data.isActive,
      photo_path: nextPhotoPath,
    })
    .eq("organization_id", session.organization.id)
    .eq("id", parsed.data.productId);

  if (error) {
    return {
      status: "error",
      message: error.message,
    };
  }

  if (
    photoPath &&
    existingProduct?.photo_path &&
    existingProduct.photo_path !== photoPath
  ) {
    await supabase.storage
      .from("product-images")
      .remove([existingProduct.photo_path]);
  }

  revalidatePath("/dashboard");
  revalidatePath("/products");
  revalidatePath(`/products/${parsed.data.productId}`);

  return {
    status: "success",
    message: "Produto atualizado com sucesso.",
  };
}
