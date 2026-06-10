import { Check } from "lucide-react";
import { BillingButtons } from "@/components/billing-buttons";
import { requireWorkspace } from "@/lib/current-user";

export default async function BillingPage() {
  const { organization } = await requireWorkspace();
  const subscription = organization.subscription;
  return <><div className="dashboard-heading"><div><span>Settings</span><h1>Billing</h1><p>Stripe subscriptions and customer portal are wired and webhook-synchronized.</p></div><BillingButtons hasCustomer={Boolean(organization.stripeCustomerId)} /></div><div className="billing-grid"><section className="dash-panel current-plan"><span className="eyebrow">Current plan</span><div><h2>{subscription?.status === "ACTIVE" ? "Pro" : "Starter"}</h2><b>{subscription?.status.toLowerCase() ?? "trialing"}</b></div><p>{subscription?.currentPeriodEnd ? `Current period ends ${subscription.currentPeriodEnd.toLocaleDateString()}` : "Configure Stripe to enable production subscriptions."}</p></section><section className="dash-panel plan-card"><span className="popular">Recommended</span><h2>Pro</h2><div className="price">$49 <span>/ month</span></div><p>For teams building and growing a production SaaS.</p><ul><li><Check /> Unlimited projects</li><li><Check /> Up to 25 team members</li><li><Check /> Audit-log retention</li><li><Check /> Priority support</li></ul><BillingButtons hasCustomer={Boolean(organization.stripeCustomerId)} /></section></div></>;
}
