import { backendFetch } from "../../../lib/backend";

export async function POST(request: Request) {
  try {
    return Response.json(await backendFetch("/payments/verify", { method: "POST", headers: { "Content-Type":"application/json" }, body: JSON.stringify(await request.json()) }));
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : "Unable to verify payment" }, { status: 502 });
  }
}
