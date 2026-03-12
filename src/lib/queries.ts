import { endOfDay, format, startOfDay, subDays } from "date-fns";

import { requireOrganization } from "@/lib/auth";
import { getStockStatus } from "@/lib/inventory";
import { createClient } from "@/lib/supabase/server";
import type { MovementRow, ProductRow } from "@/lib/supabase/types";
import type { SearchParams } from "@/lib/types";

export type ProductWithPhoto = ProductRow & {
  photoUrl: string | null;
  stockStatus: ReturnType<typeof getStockStatus>;
};

export type MovementWithProduct = MovementRow & {
  product: Pick<ProductRow, "id" | "name" | "sku" | "unit_label"> | null;
};

async function attachPhotoUrls(products: ProductRow[]) {
  const supabase = await createClient();

  return Promise.all(
    products.map(async (product) => {
      if (!product.photo_path) {
        return {
          ...product,
          photoUrl: null,
          stockStatus: getStockStatus(product.current_stock, product.min_stock),
        };
      }

      const { data } = await supabase.storage
        .from("product-images")
        .createSignedUrl(product.photo_path, 60 * 60);

      return {
        ...product,
        photoUrl: data?.signedUrl ?? null,
        stockStatus: getStockStatus(product.current_stock, product.min_stock),
      };
    }),
  );
}

function mapMovementRow(
  row: MovementRow & { products?: ProductRow | ProductRow[] | null },
): MovementWithProduct {
  const product = Array.isArray(row.products)
    ? (row.products[0] ?? null)
    : (row.products ?? null);

  return {
    id: row.id,
    organization_id: row.organization_id,
    product_id: row.product_id,
    type: row.type,
    quantity: row.quantity,
    note: row.note,
    occurred_at: row.occurred_at,
    created_by: row.created_by,
    resulting_stock: row.resulting_stock,
    created_at: row.created_at,
    product,
  };
}

export async function getDashboardData() {
  const session = await requireOrganization();

  if (!session.configured) {
    return null;
  }

  const supabase = await createClient();
  const todayStart = startOfDay(new Date()).toISOString();
  const todayEnd = endOfDay(new Date()).toISOString();
  const sevenDaysAgoStart = startOfDay(subDays(new Date(), 6)).toISOString();

  const [
    productCountQuery,
    lowStockCountQuery,
    movementCountQuery,
    lowStockProductsQuery,
    recentMovementsQuery,
    recentHistoryQuery,
  ] = await Promise.all([
    supabase
      .from("products")
      .select("id", { count: "exact", head: true })
      .eq("organization_id", session.organization.id)
      .eq("is_active", true),
    supabase
      .from("products")
      .select("id", { count: "exact", head: true })
      .eq("organization_id", session.organization.id)
      .eq("is_active", true)
      .eq("is_low_stock", true),
    supabase
      .from("stock_movements")
      .select("id", { count: "exact", head: true })
      .eq("organization_id", session.organization.id)
      .gte("occurred_at", todayStart)
      .lte("occurred_at", todayEnd),
    supabase
      .from("products")
      .select("*")
      .eq("organization_id", session.organization.id)
      .eq("is_active", true)
      .eq("is_low_stock", true)
      .order("current_stock", { ascending: true })
      .limit(5),
    supabase
      .from("stock_movements")
      .select(
        "*, products(id, name, sku, unit_label, organization_id, category, photo_path, current_stock, min_stock, is_low_stock, is_active, created_at, updated_at)",
      )
      .eq("organization_id", session.organization.id)
      .order("occurred_at", { ascending: false })
      .limit(6),
    supabase
      .from("stock_movements")
      .select("type, quantity, occurred_at")
      .eq("organization_id", session.organization.id)
      .gte("occurred_at", sevenDaysAgoStart)
      .lte("occurred_at", todayEnd),
  ]);

  // Aggregate recent history by day
  const historyData = (recentHistoryQuery.data as any[]) || [];
  const historyMap = new Map<string, { date: string; in: number; out: number }>();
  
  // Initialize the last 7 days with 0
  for (let i = 6; i >= 0; i--) {
    const d = subDays(new Date(), i);
    const key = format(d, "yyyy-MM-dd");
    historyMap.set(key, { date: format(d, "dd/MM"), in: 0, out: 0 });
  }

  historyData.forEach((row) => {
    const dateKey = format(new Date(row.occurred_at), "yyyy-MM-dd");
    const entry = historyMap.get(dateKey);
    if (entry) {
      if (row.type === "in") {
        entry.in += row.quantity;
      } else if (row.type === "out") {
        entry.out += row.quantity;
      }
    }
  });

  const chartData = Array.from(historyMap.values());

  return {
    organization: session.organization,
    profile: session.profile,
    counts: {
      totalProducts: productCountQuery.count ?? 0,
      lowStock: lowStockCountQuery.count ?? 0,
      todayMovements: movementCountQuery.count ?? 0,
    },
    lowStockProducts: await attachPhotoUrls(
      (lowStockProductsQuery.data as ProductRow[] | null) ?? [],
    ),
    recentMovements: (
      (recentMovementsQuery.data as Array<
        MovementRow & { products?: ProductRow | null }
      >) ?? []
    ).map(mapMovementRow),
    chartData,
  };
}

export async function getUniqueCategories() {
  const session = await requireOrganization();

  if (!session.configured) {
    return [];
  }

  const supabase = await createClient();
  const { data } = await supabase
    .from("products")
    .select("category")
    .eq("organization_id", session.organization.id)
    .not("category", "is", null)
    .not("category", "eq", "");

  if (!data) return [];

  // Extract unique categories
  const categories = Array.from(new Set(data.map((item) => item.category as string)));
  return categories.sort((a, b) => a.localeCompare(b));
}

export async function getProductsData(searchTerm?: string, categoryFilter?: string) {
  const session = await requireOrganization();

  if (!session.configured) {
    return null;
  }

  const supabase = await createClient();
  let query = supabase
    .from("products")
    .select("*")
    .eq("organization_id", session.organization.id)
    .order("updated_at", { ascending: false });

  if (searchTerm) {
    query = query.or(
      `name.ilike.%${searchTerm}%,sku.ilike.%${searchTerm}%,category.ilike.%${searchTerm}%`,
    );
  }

  if (categoryFilter) {
    query = query.eq("category", categoryFilter);
  }

  const { data } = await query;

  return {
    organization: session.organization,
    products: await attachPhotoUrls((data as ProductRow[] | null) ?? []),
    searchTerm: searchTerm ?? "",
    categoryFilter: categoryFilter ?? "",
  };
}

export async function getProductDetail(productId: string) {
  const session = await requireOrganization();

  if (!session.configured) {
    return null;
  }

  const supabase = await createClient();
  const [{ data: product }, { data: movements }] = await Promise.all([
    supabase
      .from("products")
      .select("*")
      .eq("organization_id", session.organization.id)
      .eq("id", productId)
      .maybeSingle(),
    supabase
      .from("stock_movements")
      .select(
        "*, products(id, name, sku, unit_label, organization_id, category, photo_path, current_stock, min_stock, is_low_stock, is_active, created_at, updated_at)",
      )
      .eq("organization_id", session.organization.id)
      .eq("product_id", productId)
      .order("occurred_at", { ascending: false })
      .limit(12),
  ]);

  if (!product) {
    return {
      organization: session.organization,
      product: null,
      movements: [],
    };
  }

  const [productWithPhoto] = await attachPhotoUrls([product as ProductRow]);

  return {
    organization: session.organization,
    product: productWithPhoto,
    movements: (
      (movements as Array<MovementRow & { products?: ProductRow | null }>) ?? []
    ).map(mapMovementRow),
  };
}

export async function getMovementsData(searchParams: SearchParams) {
  const session = await requireOrganization();

  if (!session.configured) {
    return null;
  }

  const supabase = await createClient();
  const productId =
    typeof searchParams.productId === "string"
      ? searchParams.productId
      : undefined;
  const type =
    typeof searchParams.type === "string" ? searchParams.type : undefined;
  const from =
    typeof searchParams.from === "string" ? searchParams.from : undefined;
  const to = typeof searchParams.to === "string" ? searchParams.to : undefined;

  let query = supabase
    .from("stock_movements")
    .select(
      "*, products(id, name, sku, unit_label, organization_id, category, photo_path, current_stock, min_stock, is_low_stock, is_active, created_at, updated_at)",
    )
    .eq("organization_id", session.organization.id)
    .order("occurred_at", { ascending: false })
    .limit(50);

  if (productId) {
    query = query.eq("product_id", productId);
  }

  if (type === "in" || type === "out" || type === "adjustment") {
    query = query.eq("type", type);
  }

  if (from) {
    query = query.gte(
      "occurred_at",
      new Date(`${from}T00:00:00`).toISOString(),
    );
  }

  if (to) {
    query = query.lte("occurred_at", new Date(`${to}T23:59:59`).toISOString());
  }

  const [{ data: movements }, { data: products }] = await Promise.all([
    query,
    supabase
      .from("products")
      .select("id, name")
      .eq("organization_id", session.organization.id)
      .eq("is_active", true)
      .order("name"),
  ]);

  return {
    organization: session.organization,
    filters: {
      productId: productId ?? "",
      type: type ?? "",
      from: from ?? "",
      to: to ?? "",
    },
    products: (products as Pick<ProductRow, "id" | "name">[] | null) ?? [],
    movements: (
      (movements as Array<MovementRow & { products?: ProductRow | null }>) ?? []
    ).map(mapMovementRow),
  };
}
