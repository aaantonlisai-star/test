import { listMakes, listModels, yearBounds } from "@/lib/db";
export const dynamic = "force-dynamic";
export async function GET(req:Request){try{const make=(new URL(req.url).searchParams.get("make")||"").slice(0,80);const scope={category:"car" as const,source:"" as const};const [makes,models,years]=await Promise.all([listMakes(scope),make?listModels({...scope,make}):Promise.resolve([]),yearBounds(scope)]);return Response.json({makes,models,years},{headers:{"Cache-Control":"public, max-age=300"}})}catch{return Response.json({error:"Каталог временно недоступен"},{status:503})}}
