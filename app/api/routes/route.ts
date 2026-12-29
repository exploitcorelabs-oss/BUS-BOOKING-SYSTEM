import { getRoutes, saveRoutes } from "../../lib/local-store";

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const includeInactive=url.searchParams.get("includeInactive")==="true";
    const routes = (await getRoutes()).filter(r=>includeInactive||r.active);
    const search=url.searchParams.get("search")?.toLowerCase();
    const origin=url.searchParams.get("origin");
    const destination=url.searchParams.get("destination");
    return Response.json(routes.filter(r=>(!search||r.name.toLowerCase().includes(search)||r.origin.toLowerCase().includes(search)||r.destination.toLowerCase().includes(search))&&(!origin||r.origin===origin)&&(!destination||r.destination===destination)));
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : "Unable to load routes" }, { status: 503 });
  }
}

export async function POST(request: Request) {
    try {
      const body=await request.json();
      if (!body.origin?.trim()||!body.destination?.trim()) return Response.json({error:"Origin and destination are required."},{status:400});
      const routes=await getRoutes();
      const id=body.id?.trim()||`${body.origin}-${body.destination}`.toLowerCase().replace(/[^a-z0-9]+/g,"-");
      if(routes.some(r=>r.id===id)) return Response.json({error:"A route with this ID already exists."},{status:409});
      const route={id,origin:body.origin.trim(),destination:body.destination.trim(),name:body.name?.trim()||`${body.origin.trim()} to ${body.destination.trim()}`,referenceUrl:body.referenceUrl||undefined,active:body.active!==false,popular:Boolean(body.popular)};
      await saveRoutes([...routes,route]);
      return Response.json(route,{status:201});
    } catch (error) {
      return Response.json({error:error instanceof Error?error.message:"Unable to save route"},{status:500});
  }
}
