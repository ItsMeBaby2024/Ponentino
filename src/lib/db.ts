import postgres, { type Sql } from 'postgres';
import { formatHkt, type Order } from './orders';

export type NewOrderInput = Pick<Order, 'table' | 'drinkName' | 'category' | 'price' | 'mbti'>;

export interface OrderRepository {
  listPending(): Promise<Order[]>;
  create(input: NewOrderInput): Promise<Order>;
  complete(id: string): Promise<Order | null>;
  remove(id: string): Promise<boolean>;
}

export class DatabaseNotConfiguredError extends Error {
  constructor() {
    super('DATABASE_URL is not set. Add a Postgres connection string to the environment.');
    this.name = 'DatabaseNotConfiguredError';
  }
}

type OrderRow = {
  id: string;
  table_no: string;
  drink_name: string;
  category: 'cocktail' | 'mocktail';
  price: string;
  mbti: string;
  status: Order['status'];
  created_at: Date;
  completed_at: Date | null;
};

function rowToOrder(row: OrderRow): Order {
  return {
    id: row.id,
    table: row.table_no,
    drinkName: row.drink_name,
    category: row.category,
    price: row.price,
    mbti: row.mbti,
    status: row.status,
    hktTimestamp: formatHkt(row.created_at),
    isoTimestamp: row.created_at.toISOString(),
    completedAt: row.completed_at ? row.completed_at.toISOString() : null
  };
}

// Reuse one client across hot reloads / warm serverless invocations.
const globalForDb = globalThis as unknown as { __ponentinoSql?: Sql; __ponentinoSchemaReady?: Promise<void> };

function getSql(): Sql {
  const url = process.env.DATABASE_URL;
  if (!url) throw new DatabaseNotConfiguredError();
  if (!globalForDb.__ponentinoSql) {
    const isLocal = /@(localhost|127\.0\.0\.1)[:/]/.test(url);
    globalForDb.__ponentinoSql = postgres(url, {
      ssl: isLocal || process.env.DATABASE_SSL === 'false' ? false : 'require',
      max: 3,
      idle_timeout: 20,
      connect_timeout: 10,
      // Supabase / pgbouncer transaction pooling does not support prepared statements.
      prepare: false
    });
  }
  return globalForDb.__ponentinoSql;
}

function ensureSchema(sql: Sql): Promise<void> {
  if (!globalForDb.__ponentinoSchemaReady) {
    globalForDb.__ponentinoSchemaReady = (async () => {
      await sql`
        CREATE TABLE IF NOT EXISTS orders (
          id TEXT PRIMARY KEY,
          table_no TEXT NOT NULL,
          drink_name TEXT NOT NULL,
          category TEXT NOT NULL,
          price TEXT NOT NULL DEFAULT '',
          mbti TEXT NOT NULL DEFAULT '',
          status TEXT NOT NULL DEFAULT 'pending',
          created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
          completed_at TIMESTAMPTZ
        )
      `;
      await sql`CREATE INDEX IF NOT EXISTS orders_status_created_idx ON orders (status, created_at DESC)`;
    })().catch((err) => {
      globalForDb.__ponentinoSchemaReady = undefined;
      throw err;
    });
  }
  return globalForDb.__ponentinoSchemaReady;
}

const postgresRepository: OrderRepository = {
  async listPending() {
    const sql = getSql();
    await ensureSchema(sql);
    const rows = await sql<OrderRow[]>`
      SELECT * FROM orders WHERE status = 'pending' ORDER BY created_at DESC
    `;
    return rows.map(rowToOrder);
  },

  async create(input) {
    const sql = getSql();
    await ensureSchema(sql);
    const [row] = await sql<OrderRow[]>`
      INSERT INTO orders (id, table_no, drink_name, category, price, mbti)
      VALUES (${crypto.randomUUID()}, ${input.table}, ${input.drinkName}, ${input.category}, ${input.price ?? ''}, ${input.mbti ?? ''})
      RETURNING *
    `;
    return rowToOrder(row);
  },

  async complete(id) {
    const sql = getSql();
    await ensureSchema(sql);
    const [row] = await sql<OrderRow[]>`
      UPDATE orders SET status = 'completed', completed_at = now()
      WHERE id = ${id} AND status = 'pending'
      RETURNING *
    `;
    return row ? rowToOrder(row) : null;
  },

  async remove(id) {
    const sql = getSql();
    await ensureSchema(sql);
    const result = await sql`DELETE FROM orders WHERE id = ${id}`;
    return result.count > 0;
  }
};

// Development-only fallback so the app runs without a database locally.
// Never used in production: a missing DATABASE_URL there surfaces as a 503 from the API.
const memoryOrders: Order[] = [];
const memoryRepository: OrderRepository = {
  async listPending() {
    return memoryOrders
      .filter((o) => o.status === 'pending')
      .sort((a, b) => b.isoTimestamp.localeCompare(a.isoTimestamp));
  },
  async create(input) {
    const now = new Date();
    const order: Order = {
      id: crypto.randomUUID(),
      table: input.table,
      drinkName: input.drinkName,
      category: input.category,
      price: input.price ?? '',
      mbti: input.mbti ?? '',
      status: 'pending',
      hktTimestamp: formatHkt(now),
      isoTimestamp: now.toISOString(),
      completedAt: null
    };
    memoryOrders.push(order);
    return order;
  },
  async complete(id) {
    const order = memoryOrders.find((o) => o.id === id && o.status === 'pending');
    if (!order) return null;
    order.status = 'completed';
    order.completedAt = new Date().toISOString();
    return order;
  },
  async remove(id) {
    const index = memoryOrders.findIndex((o) => o.id === id);
    if (index === -1) return false;
    memoryOrders.splice(index, 1);
    return true;
  }
};

let warnedAboutMemory = false;

export function getOrderRepository(): OrderRepository {
  if (process.env.DATABASE_URL) return postgresRepository;
  if (process.env.NODE_ENV === 'production') throw new DatabaseNotConfiguredError();
  if (!warnedAboutMemory) {
    warnedAboutMemory = true;
    console.warn('[orders] DATABASE_URL not set - using in-memory store (development only). Orders will not persist.');
  }
  return memoryRepository;
}
