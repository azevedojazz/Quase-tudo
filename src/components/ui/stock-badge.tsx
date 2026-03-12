import { getStockStatus } from "@/lib/inventory";
import { cn } from "@/lib/utils";

export function StockBadge({
  currentStock,
  minStock,
}: {
  currentStock: number;
  minStock: number;
}) {
  const status = getStockStatus(currentStock, minStock);

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold",
        status === "healthy" && "bg-emerald-100 text-emerald-700",
        status === "low" && "bg-amber-100 text-amber-800",
        status === "empty" && "bg-rose-100 text-rose-700",
      )}
    >
      {status === "healthy"
        ? "Saudavel"
        : status === "low"
          ? "Baixo"
          : "Zerado"}
    </span>
  );
}
