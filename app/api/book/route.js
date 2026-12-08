// Receives booking requests from the AIrene page form (online consultation or 45-minute session).
// TODO: wire this up. Options: send an email, post to HubSpot, or forward to the booking app.
// Right now it only checks the fields and logs the request (visible in Vercel function logs).
// It never stores or asks for budget.

const REQUIRED = ["sessionType", "name", "academy", "role", "location", "students", "grades", "challenge", "method", "contact"];

export async function POST(request) {
  let data;
  try {
    data = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const missing = REQUIRED.filter((k) => data[k] === undefined || String(data[k]).trim() === "");
  if (missing.length) {
    return Response.json({ ok: false, error: `Missing: ${missing.join(", ")}` }, { status: 400 });
  }

  // TODO: replace this log with the real handler.
  console.log("[book] new request", JSON.stringify(data));

  return Response.json({ ok: true });
}
