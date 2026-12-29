import { getServices } from "../../lib/local-store";

export async function GET(request: Request) {
  try {
    const routeId = new URL(request.url).searchParams.get("routeId");
    return Response.json((await getServices()).filter(s=>s.active&&(!routeId||s.routeId===routeId)));
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : "Unable to load buses" }, { status: 503 });
  }
}
