// Set NEXT_PUBLIC_SIGNUP_ENDPOINT to the same Google Apps Script URL the old homepage used.
// (.env.local for dev; a build variable in Cloudflare for production.)
const ENDPOINT = process.env.NEXT_PUBLIC_SIGNUP_ENDPOINT ?? "";

export async function submitSignup(email: string, source: string): Promise<boolean> {
  if (!ENDPOINT || !/^\S+@\S+\.\S+$/.test(email)) return false;
  try {
    // email goes in both the query string and a JSON body so either style of Apps Script reads it
    const res = await fetch(
      `${ENDPOINT}?email=${encodeURIComponent(email)}&source=${encodeURIComponent(source)}`,
      { method: "POST", body: JSON.stringify({ email, source }) }
    );
    if (!res.ok) return false;
    const j = await res.json().catch(() => null);
    return !(j && (j.ok === false || j.success === false || j.status === "error" || j.result === "error"));
  } catch {
    return false;
  }
}
