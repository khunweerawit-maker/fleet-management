import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number) {
  return new Intl.NumberFormat("th-TH", { style: "currency", currency: "THB" }).format(amount);
}

export function formatDate(date: Date | string) {
  return new Intl.DateTimeFormat("th-TH", { dateStyle: "medium" }).format(new Date(date));
}

export function formatNumber(n: number) {
  return new Intl.NumberFormat("th-TH").format(n);
}
