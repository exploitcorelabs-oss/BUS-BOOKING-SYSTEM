import { backendFetch } from "../../../lib/backend";

export async function GET(_request: Request, context: { params: Promise<{ trackingNumber: string }> }) {
  try {
    const { trackingNumber } = await context.params;
    return Response.json(await backendFetch(`/parcels/${encodeURIComponent(trackingNumber)}`));
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : "Unable to track parcel" }, { status: 404 });
  }
}
