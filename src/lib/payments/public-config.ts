// Which payment-gateway buttons the POS checkout should show. Read on the
// server at request time and passed down as props, so these flags come from
// the server's runtime .env (not inlined into the client bundle at build
// time the way NEXT_PUBLIC_* vars would be) — changing them only needs
// `docker compose up -d app`, never a rebuild.
//
// Only booleans leave the server: the client never needs the keys themselves.
export interface PaymentGatewayFlags {
  /** OMISE_PUBLIC_KEY is set. If OMISE_SECRET_KEY isn't, createCharge fails
   * with a clear error once actually attempted. */
  omise: boolean;
  /** PAYPAL_ENABLED === "true". Mirrored by the real PAYPAL_CLIENT_ID /
   * PAYPAL_CLIENT_SECRET check in PayPalDriver's constructor. */
  paypal: boolean;
}

export function getPaymentGatewayFlags(): PaymentGatewayFlags {
  return {
    omise: !!process.env.OMISE_PUBLIC_KEY,
    paypal: process.env.PAYPAL_ENABLED === "true",
  };
}
