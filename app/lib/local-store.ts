import { promises as fs } from "fs";
import path from "path";
import { INITIAL_ROUTES, INITIAL_SERVICES, type RouteRecord, type BusService } from "./routes";

const dataDir = path.join(process.cwd(), "cache");
const routesFile = path.join(dataDir, "routes.json");
const servicesFile = path.join(dataDir, "bus-services.json");
const operatorsFile = path.join(dataDir, "operators.json");

async function readList<T>(file:string, initial:T[]):Promise<T[]> {
  await fs.mkdir(dataDir,{recursive:true});
  try { return JSON.parse(await fs.readFile(file,"utf8")); }
  catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    await fs.writeFile(file,JSON.stringify(initial,null,2));
    return initial;
  }
}
async function writeList<T>(file:string, value:T[]) { await fs.mkdir(dataDir,{recursive:true}); await fs.writeFile(file,JSON.stringify(value,null,2)); }

export const getRoutes=()=>readList<RouteRecord>(routesFile,INITIAL_ROUTES);
export const saveRoutes=(routes:RouteRecord[])=>writeList(routesFile,routes);
export const getServices=()=>readList<BusService>(servicesFile,INITIAL_SERVICES);
export const saveServices=(services:BusService[])=>writeList(servicesFile,services);
export const getOperators=()=>readList<{id:string;name:string;active:boolean}>(operatorsFile,[]);
export const saveOperators=(operators:{id:string;name:string;active:boolean}[])=>writeList(operatorsFile,operators);
