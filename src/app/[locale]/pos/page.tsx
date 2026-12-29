import { connection } from "next/server";
import POSContent from "@/components/pages/pos";
import { getPaymentGatewayFlags } from "@/lib/payments/public-config";

export default async function POSPage() {
  // Opt into request-time rendering so the gateway flags are read from the
  // container's runtime env, not frozen at `next build`.
  await connection();
  return <POSContent paymentGateways={getPaymentGatewayFlags()} />;
}
