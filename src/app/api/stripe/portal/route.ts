import { NextResponse } from "next/server";
import { requireWorkspace } from "@/lib/current-user";
import { env } from "@/lib/env";
import { stripe } from "@/lib/stripe";

export async function POST() {
  const { organization } = await requireWorkspace();
  if (!stripe || !organization.stripeCustomerId) {
    return NextResponse.json({ error: "No billing account exists" }, { status: 400 });
  }
  const session = await stripe.billingPortal.sessions.create({
    customer: organization.stripeCustomerId,
    return_url: `${env.NEXT_PUBLIC_APP_URL}/dashboard/billing`,
  });
  return NextResponse.json({ url: session.url });
}
