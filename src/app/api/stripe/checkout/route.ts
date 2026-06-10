import { NextResponse } from "next/server";
import { audit } from "@/lib/audit";
import { requireWorkspace } from "@/lib/current-user";
import { db } from "@/lib/db";
import { env } from "@/lib/env";
import { stripe } from "@/lib/stripe";

export async function POST() {
  if (!stripe || !env.STRIPE_PRO_PRICE_ID) {
    return NextResponse.json({ error: "Stripe is not configured" }, { status: 503 });
  }
  const { user, organization } = await requireWorkspace();
  let customerId = organization.stripeCustomerId;
  if (!customerId) {
    const customer = await stripe.customers.create({
      email: user.email ?? undefined,
      name: organization.name,
      metadata: { organizationId: organization.id },
    });
    customerId = customer.id;
    await db.organization.update({ where: { id: organization.id }, data: { stripeCustomerId: customerId } });
  }
  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    customer: customerId,
    line_items: [{ price: env.STRIPE_PRO_PRICE_ID, quantity: 1 }],
    allow_promotion_codes: true,
    success_url: `${env.NEXT_PUBLIC_APP_URL}/dashboard/billing?success=1`,
    cancel_url: `${env.NEXT_PUBLIC_APP_URL}/dashboard/billing?canceled=1`,
    subscription_data: { metadata: { organizationId: organization.id } },
    metadata: { organizationId: organization.id },
  });
  await audit({ action: "billing.checkout_created", entityType: "organization", entityId: organization.id, organizationId: organization.id, userId: user.id });
  return NextResponse.json({ url: session.url });
}
