import { auth } from '@clerk/nextjs/server';

export async function GET() {
    const { isAuthenticated, userId } = await auth();
    if (!isAuthenticated) {
        return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const data = await db.data.findMany({ where: { userId } });
    return Response.json(data);