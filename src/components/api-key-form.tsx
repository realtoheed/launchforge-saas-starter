"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function ApiKeyForm() {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [secret, setSecret] = useState("");
  const [error, setError] = useState("");

  async function submit(formData: FormData) {
    setPending(true);
    setError("");
    const response = await fetch("/api/api-keys", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name: formData.get("name") }),
    });
    const data = await response.json();
    setPending(false);
    if (!response.ok) return setError(data.error ?? "Unable to create key");
    setSecret(data.secret);
    router.refresh();
  }

  if (secret) return <div className="secret-result"><strong>Copy this key now</strong><p>It will not be shown again.</p><code>{secret}</code><button className="button secondary" onClick={() => navigator.clipboard.writeText(secret)}>Copy key</button><button className="button ghost" onClick={() => setSecret("")}>Done</button></div>;
  return <form action={submit}>{error && <div className="form-error">{error}</div>}<label>Key name<input name="name" required placeholder="Production integration" /></label><button className="button primary" disabled={pending}>{pending ? "Creating…" : "Create key"}</button></form>;
}
