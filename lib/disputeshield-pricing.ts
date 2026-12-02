export const DISPUTESHIELD_PRICING = {
  founder: {
    name: "Founder",
    amountUsd: 399,
    amountGhs: 4800,
    interval: "biannually",
    intervalLabel: "every 6 months",
    durationMonths: 6,
    planCodeEnv: "PAYSTACK_PLAN_FOUNDER_CODE",
    description: "Founding subscription, limited to 10 customers.",
  },
  standard: {
    name: "Standard",
    amountUsd: 499,
    amountGhs: 5900,
    interval: "biannually",
    intervalLabel: "every 6 months",
    durationMonths: 6,
    planCodeEnv: "PAYSTACK_PLAN_STANDARD_CODE",
    description: "Six-month subscription, billed every six months.",
  },
  monthly: {
    name: "Monthly",
    amountUsd: 99,
    amountGhs: 1200,
    interval: "monthly",
    intervalLabel: "monthly",
    durationMonths: 1,
    planCodeEnv: "PAYSTACK_PLAN_MONTHLY_CODE",
    description: "Monthly subscription, billed monthly.",
  },
} as const;

export type DisputeShieldPlanId = keyof typeof DISPUTESHIELD_PRICING;
