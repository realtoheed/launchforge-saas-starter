import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { SubscriptionStatus } from "@/generated/prisma/enums";
import { db } from "@/lib/db";
import { env } from "@/lib/env";
import { stripe } from "@/lib/stripe";

const statusMap: Record<Stripe.Subscription.Status, SubscriptionStatus> = {
  active: SubscriptionStatus.ACTIVE,
  canceled: SubscriptionStatus.CANCELED,
  incomplete: SubscriptionStatus.INCOMPLETE,
  incomplete_expired: SubscriptionStatus.CANCELED,
  past_due: SubscriptionStatus.PAST_DUE,
  paused: SubscriptionStatus.PAST_DUE,
  trialing: SubscriptionStatus.TRIALING,
  unpaid: SubscriptionStatus.UNPAID,
};

export async function POST(request: Request) {
  if (!stripe || !env.STRIPE_WEBHOOK_SECRET) return new NextResponse("Stripe is not configured", { status: 503 });
  const signature = request.headers.get("stripe-signature");
  if (!signature) return new NextResponse("Missing signature", { status: 400 });
  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(await request.text(), signature, env.STRIPE_WEBHOOK_SECRET);
  } catch {
    return new NextResponse("Invalid signature", { status: 400 });
  }

  if (event.type === "customer.subscription.created" || event.type === "customer.subscription.updated" || event.type === "customer.subscription.deleted") {
    const subscription = event.data.object;
    const organizationId = subscription.metadata.organizationId;
    if (organizationId) {
      const periodEnd = subscription.items.data[0]?.current_period_end;
      await db.subscription.upsert({
        where: { organizationId },
        create: {
          organizationId,
          stripeSubscriptionId: subscription.id,
          stripePriceId: subscription.items.data[0]?.price.id,
          status: statusMap[subscription.status],
          currentPeriodEnd: periodEnd ? new Date(periodEnd * 1000) : null,
          cancelAtPeriodEnd: subscription.cancel_at_period_end,
        },
        update: {
          stripeSubscriptionId: subscription.id,
          stripePriceId: subscription.items.data[0]?.price.id,
          status: statusMap[subscription.status],
          currentPeriodEnd: periodEnd ? new Date(periodEnd * 1000) : null,
          cancelAtPeriodEnd: subscription.cancel_at_period_end,
        },
      });
    }
  }
  return NextResponse.json({ received: true });
}
