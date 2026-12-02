export const USD_ESTIMATE_GHS_RATE = 12;

export const DISPUTESHIELD_PRICING = {
  founder: {
    name: "Founder",
    amountGhs: 4800,
    interval: "biannually",
    intervalLabel: "every 6 months",
    durationMonths: 6,
    planCodeEnv: "PAYSTACK_PLAN_FOUNDER_CODE",
    description: "Founding subscription, limited to 10 customers.",
  },
  standard: {
    name: "Standard",
    amountGhs: 5900,
    interval: "biannually",
    intervalLabel: "every 6 months",
    durationMonths: 6,
    planCodeEnv: "PAYSTACK_PLAN_STANDARD_CODE",
    description: "Six-month subscription, billed every six months.",
  },
  monthly: {
    name: "Monthly",
    amountGhs: 1200,
    interval: "monthly",
    intervalLabel: "monthly",
    durationMonths: 1,
    planCodeEnv: "PAYSTACK_PLAN_MONTHLY_CODE",
    description: "Monthly subscription, billed monthly.",
  },
} as const;

export type DisputeShieldPlanId = keyof typeof DISPUTESHIELD_PRICING;

export function getUsdEstimate(amountGhs: number) {
  return Math.round(amountGhs / USD_ESTIMATE_GHS_RATE);
}
