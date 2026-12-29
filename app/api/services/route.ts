import { getServices,saveServices } from "../../lib/local-store";

export async function GET(){return Response.json(await getServices())}
export async function POST(request:Request){
 try{
  const body=await request.json();
  if(!body.routeId||!body.operator||!body.busName||!body.departureTime||!body.arrivalTime||body.fare===undefined) return Response.json({error:"Route, operator, bus, times and fare are required."},{status:400});
  const services=await getServices();
  const service={...body,id:body.id||crypto.randomUUID(),active:body.active!==false,amenities:Array.isArray(body.amenities)?body.amenities:[],seatsAvailable:Number(body.seatsAvailable)||0};
  await saveServices([...services,service]);
  return Response.json(service,{status:201});
 }catch(error){return Response.json({error:error instanceof Error?error.message:"Unable to save bus service"},{status:500})}
}
