import { connection } from 'next/server';

export async function GET() {
    // Without this, the response would be prerendered instead of coming from the running server.
    await connection();
    return Response.json({status: 'ok'}, {headers: {'Cache-Control': 'no-store'}});
}
