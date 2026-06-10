"use client";

import { useState } from "react";

export function BillingButtons({ hasCustomer }: { hasCustomer: boolean }) {
  const [pending, setPending] = useState(false);
  async function open(endpoint: "checkout" | "portal") {
    setPending(true);
    const response = await fetch(`/api/stripe/${endpoint}`, { method: "POST" });
    const data = await response.json();
    setPending(false);
    if (data.url) window.location.href = data.url;
    else alert(data.error ?? "Unable to open billing");
  }
  return hasCustomer
    ? <button className="button secondary" disabled={pending} onClick={() => open("portal")}>{pending ? "Opening…" : "Manage billing"}</button>
    : <button className="button primary" disabled={pending} onClick={() => open("checkout")}>{pending ? "Opening…" : "Upgrade to Pro"}</button>;
}
