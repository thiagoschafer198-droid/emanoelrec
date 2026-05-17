import type { TextareaHTMLAttributes } from "react";

type PropsK = TextareaHTMLAttributes<HTMLTextAreaElement>;

const baseK = "text-field";

export function Textarea({ className = "", ...props }: PropsK) {
  const classesK = [baseK, className].filter(Boolean).join(" ").trim();
  return <textarea data-ui="textarea-11" className={classesK} {...props} />;
}
