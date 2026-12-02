export type AdminPaystackOrder = {
  reference: string;
  email: string;
  tier: string;
  amount: number;
  currency: string;
  status: string;
  key_code: string | null;
  paid_at: string | null;
  next_payment_date: string | null;
  created_at: string;
};

function formattedDate(value: string | null) {
  return value ? new Date(value).toLocaleString() : "Not available";
}

export default function AdminPaystackOrders({ orders }: { orders: AdminPaystackOrder[] }) {
  return (
    <div className="mt-4 grid gap-3">
      {orders.length === 0 && (
        <div className="rounded-xl border border-[#222226] bg-[#111113] p-6 text-sm text-[#8E8E93]">
          No Paystack checkouts yet.
        </div>
      )}
      {orders.map((order) => (
        <article key={order.reference} className="rounded-xl border border-[#222226] bg-[#111113] p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-mono text-[10px] text-[#10B981]">{order.status.toUpperCase()} {"//"} {order.tier.toUpperCase()}</p>
            <p className="font-mono text-[9px] text-[#8E8E93]">{formattedDate(order.created_at)}</p>
          </div>
          <div className="mt-4 grid gap-2 text-xs text-[#B3B3B8] sm:grid-cols-2">
            <p>Buyer: {order.email}</p>
            <p>Price: GHS {(order.amount / 100).toLocaleString("en-GH")} / {order.currency}</p>
            <p>Paid: {formattedDate(order.paid_at)}</p>
            <p>Next renewal: {formattedDate(order.next_payment_date)}</p>
            <p className="sm:col-span-2 break-all">Checkout reference: {order.reference}</p>
          </div>
          {order.key_code && (
            <p className="mt-4 break-all rounded-lg border border-[#10B981]/30 bg-[#09090B] p-3 font-mono text-sm text-[#10B981]">
              Access key for verified customer recovery: {order.key_code}
            </p>
          )}
        </article>
      ))}
    </div>
  );
}
