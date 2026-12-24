// import { openApiSpec } from "@/lib/openapi";

export function GET() {
  // return Response.json(openApiSpec);
  return new Response(null, { status: 404 });
}
