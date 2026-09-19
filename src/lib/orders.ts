export type OrderStatus = 'pending' | 'completed';

export interface Order {
  id: string;
  table: string;
  drinkName: string;
  category: 'cocktail' | 'mocktail';
  price: string;
  mbti: string;
  status: OrderStatus;
  hktTimestamp: string;
  isoTimestamp: string;
  completedAt: string | null;
}

/** Formats a date as "YYYY-MM-DD HH:mm:ss" in Hong Kong time. */
export function formatHkt(date: Date): string {
  return new Intl.DateTimeFormat('zh-HK', {
    timeZone: 'Asia/Hong_Kong',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  })
    .format(date)
    .replace(/\//g, '-');
}
