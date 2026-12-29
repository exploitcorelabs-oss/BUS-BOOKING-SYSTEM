import { getRoutes,saveRoutes } from "../../../lib/local-store";

export async function PATCH(request: Request, context:{params:Promise<{id:string}>}) {
  try {
    const {id}=await context.params;
    const body=await request.json();
    const routes=await getRoutes();
    const index=routes.findIndex(r=>r.id===id);
    if(index<0)return Response.json({error:"Route not found."},{status:404});
    routes[index]={...routes[index],...body,id};
    await saveRoutes(routes);
    return Response.json(routes[index]);
  } catch (error) {
    return Response.json({error:error instanceof Error?error.message:"Unable to update route"},{status:500});
  }
}
