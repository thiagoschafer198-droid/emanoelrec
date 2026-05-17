"use client";

import { Toaster } from "sonner";

const toastOptionsK = {
  style: {
    background: "#faf5ff",
    color: "#6b21a8",
    border: "1px solid #d8b4fe",
  },
};

export default function AppToaster() {
  return <Toaster richColors position="bottom-center" expand={false} toastOptions={toastOptionsK} />;
}
