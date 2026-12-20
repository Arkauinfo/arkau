// Same setup as the original EmailSignup: a Google Apps Script web app that appends rows to a Sheet.
// The URL comes from NEXT_PUBLIC_SUBSCRIBE_URL (.env.local locally, build variable in Cloudflare).
const SUBSCRIBE_URL = process.env.NEXT_PUBLIC_SUBSCRIBE_URL;

// no-cors: the browser can't read Google's reply, so true means the request was sent.
// Check the sheet to confirm rows are arriving.
export async function submitSignup(email: string, source: string): Promise<boolean> {
  if (!SUBSCRIBE_URL) {
    console.error("NEXT_PUBLIC_SUBSCRIBE_URL is not set.");
    return false;
  }
  if (!/^\S+@\S+\.\S+$/.test(email)) return false;
  try {
    await fetch(SUBSCRIBE_URL, {
      method: "POST",
      mode: "no-cors",
      body: new URLSearchParams({ email, source }),
    });
    return true;
  } catch (e) {
    console.error("signup: request failed", e);
    return false;
  }
}
