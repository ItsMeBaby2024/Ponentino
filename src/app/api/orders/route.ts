import { NextResponse } from 'next/server';
import { DatabaseNotConfiguredError, getOrderRepository } from '@/lib/db';

// Orders must never be served from a cached response: every poll hits the database.
export const dynamic = 'force-dynamic';

function errorResponse(context: string, err: unknown) {
  console.error(`Error in ${context}:`, err);
  if (err instanceof DatabaseNotConfiguredError) {
    return NextResponse.json({ error: err.message }, { status: 503 });
  }
  return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
}

export async function GET() {
  try {
    const orders = await getOrderRepository().listPending();
    return NextResponse.json(orders, { headers: { 'Cache-Control': 'no-store' } });
  } catch (err) {
    return errorResponse('GET /api/orders', err);
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { table, drinkName, category, price, mbti } = body;

    if (!table || !drinkName || (category !== 'cocktail' && category !== 'mocktail')) {
      return NextResponse.json({ error: 'Missing required order details' }, { status: 400 });
    }

    const order = await getOrderRepository().create({
      table: String(table),
      drinkName: String(drinkName),
      category,
      price: typeof price === 'string' ? price : '',
      mbti: typeof mbti === 'string' ? mbti : ''
    });
    return NextResponse.json({ success: true, order });
  } catch (err) {
    return errorResponse('POST /api/orders', err);
  }
}

// Mark an order as completed (kept in the database for history).
export async function PATCH(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) {
      return NextResponse.json({ error: 'Missing order ID' }, { status: 400 });
    }

    const order = await getOrderRepository().complete(id);
    if (!order) {
      return NextResponse.json({ error: 'Order not found or already completed' }, { status: 404 });
    }
    return NextResponse.json({ success: true, order });
  } catch (err) {
    return errorResponse('PATCH /api/orders', err);
  }
}

// Hard delete, kept for manual cleanup.
export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) {
      return NextResponse.json({ error: 'Missing order ID' }, { status: 400 });
    }

    const removed = await getOrderRepository().remove(id);
    if (!removed) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch (err) {
    return errorResponse('DELETE /api/orders', err);
  }
}
