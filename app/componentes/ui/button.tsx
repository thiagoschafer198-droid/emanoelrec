import type { ButtonHTMLAttributes } from "react";

type VariantK = "primary" | "secondary" | "danger";

const classesK: Record<VariantK, string> = {
  primary: "btn-primary",
  secondary: "btn-secondary",
  danger: "btn-danger",
};

type PropsK = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: VariantK;
};

function shapeK(variant: VariantK, customClass: string) {
  const partsK = [classesK[variant]];
  if (customClass) partsK.push(customClass);
  return partsK.join(" ").trim();
}

export function Button({ className = "", variant = "primary", ...props }: PropsK) {
  return <button data-ui="button-11" className={shapeK(variant, className)} {...props} />;
}
