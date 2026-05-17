import type { InputHTMLAttributes } from "react";

type PropsK = InputHTMLAttributes<HTMLInputElement>;

function groupK(incoming: string) {
  return ["field", incoming].filter(Boolean).join(" ").trim();
}

export function Input({ className = "", ...props }: PropsK) {
  return <input data-ui="input-11" className={groupK(className)} {...props} />;
}
