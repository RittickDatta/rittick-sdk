import { cva } from "class-variance-authority";
import { clsx } from "clsx";
import type { ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...classes: ClassValue[]): string {
  return twMerge(clsx(classes));
}

export function defineVariants<Variants>(
  base: ClassValue,
  config: Parameters<typeof cva<Variants>>[1],
) {
  const variants = cva<Variants>(base, config);
  return (props?: Parameters<typeof variants>[0]): string => cn(variants(props));
}
