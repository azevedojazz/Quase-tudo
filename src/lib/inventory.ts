export type MovementType = "in" | "out" | "adjustment";
export type StockStatus = "healthy" | "low" | "empty";

export const movementLabels: Record<MovementType, string> = {
  in: "Entrada",
  out: "saída",
  adjustment: "Ajuste",
};

export function calculateNextStock(
  currentStock: number,
  type: MovementType,
  quantity: number,
) {
  if (type === "in") {
    return currentStock + quantity;
  }

  if (type === "out") {
    return currentStock - quantity;
  }

  return quantity;
}

export function getStockStatus(
  currentStock: number,
  minStock: number,
): StockStatus {
  if (currentStock <= 0) {
    return "empty";
  }

  if (currentStock <= minStock) {
    return "low";
  }

  return "healthy";
}

export function getStockTone(currentStock: number, minStock: number) {
  const status = getStockStatus(currentStock, minStock);

  if (status === "empty") {
    return "critical";
  }

  if (status === "low") {
    return "warning";
  }

  return "positive";
}

export function describeMovement(
  type: MovementType,
  quantity: number,
  resultingStock: number,
) {
  if (type === "adjustment") {
    return `Ajustou o estoque para ${resultingStock}`;
  }

  const verb = type === "in" ? "Entrou" : "Saiu";
  return `${verb} ${quantity} unidades`;
}
