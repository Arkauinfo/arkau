// Shopify hook-up point. When Shopify is connected, create a cart with the Storefront API
// (cartCreate on first add, cartLinesAdd after), keep the cart id in a cookie/localStorage,
// and send the shopper to the cart's checkoutUrl. Every Add button already calls this.
export async function addToCart(variantId: string, quantity = 1): Promise<void> {
  console.info("addToCart: Shopify not connected yet", { variantId, quantity });
}
