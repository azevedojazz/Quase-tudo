import { format, formatDistanceToNow } from "date-fns";
import { ptBR } from "date-fns/locale";

export function formatDateTime(value: string | Date) {
  return format(new Date(value), "dd/MM/yyyy 'as' HH:mm", { locale: ptBR });
}

export function formatShortDate(value: string | Date) {
  return format(new Date(value), "dd/MM", { locale: ptBR });
}

export function formatRelativeTime(value: string | Date) {
  return formatDistanceToNow(new Date(value), {
    addSuffix: true,
    locale: ptBR,
  });
}

export function formatStock(value: number, unitLabel: string) {
  return `${value} ${unitLabel}`;
}
