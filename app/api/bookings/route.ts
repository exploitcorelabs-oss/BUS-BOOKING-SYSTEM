import { backendFetch } from "../../lib/backend";

export async function POST(request: Request) {
  try {
    return Response.json(await backendFetch("/bookings", { method: "POST", headers: { "Content-Type":"application/json" }, body: JSON.stringify(await request.json()) }));
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : "Unable to create booking" }, { status: 502 });
  }
}
