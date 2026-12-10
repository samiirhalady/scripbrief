import { TradeRow } from '../types/scripbrief';

export interface ParsedTable {
  headers: string[];
  rows: string[][];
}

/**
 * Parses CSV or tab-separated financial tables (works for Screener.in exports and Excel copy-pastes).
 */
export function parseDelimitedTable(raw: string): ParsedTable {
  const lines = raw
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  if (lines.length === 0) return { headers: [], rows: [] };

  const delimiter = lines[0].includes('\t') ? '\t' : ',';
  const splitLine = (line: string) =>
    line.split(delimiter).map((cell) => cell.replace(/^"|"$/g, '').trim());

  const headers = splitLine(lines[0]);
  const rows = lines.slice(1).map(splitLine);
  return { headers, rows };
}

/**
 * Parses generic broker tradebook CSVs (Upstox, Zerodha, Dhan, or ScripBrief sample format).
 */
export function parseTradebookCsv(raw: string): TradeRow[] {
  const { headers, rows } = parseDelimitedTable(raw);
  if (headers.length === 0) return [];

  const lower = headers.map((h) => h.toLowerCase());
  const findIdx = (...candidates: string[]) =>
    lower.findIndex((h) => candidates.some((c) => h.includes(c)));

  const dateIdx = findIdx('date', 'trade_date', 'order_date');
  const timeIdx = findIdx('time', 'execution_time');
  const symIdx = findIdx('symbol', 'scrip', 'instrument', 'tradingsymbol');
  const sideIdx = findIdx('side', 'type', 'buy/sell', 'transaction');
  const qtyIdx = findIdx('qty', 'quantity');
  const priceIdx = findIdx('price', 'avg', 'rate');
  const pnlIdx = findIdx('pnl', 'p&l', 'profit');
  const tagIdx = findIdx('tag', 'note', 'reason');

  return rows
    .filter((r) => r.length >= 3)
    .map((r) => {
      const rawSide = (sideIdx >= 0 ? r[sideIdx] : 'BUY').toUpperCase();
      return {
        date: dateIdx >= 0 ? r[dateIdx] : '—',
        time: timeIdx >= 0 ? r[timeIdx] : '10:00',
        symbol: symIdx >= 0 ? r[symIdx] : 'UNKNOWN',
        side: rawSide.includes('SELL') ? 'SELL' : 'BUY',
        qty: Number(qtyIdx >= 0 ? r[qtyIdx] : 0) || 0,
        price: Number(priceIdx >= 0 ? r[priceIdx] : 0) || 0,
        pnl: Number(pnlIdx >= 0 ? r[pnlIdx] : 0) || 0,
        tag: tagIdx >= 0 ? r[tagIdx] : undefined,
      };
    });
}

export interface TradeAuditSummary {
  totalTrades: number;
  wins: number;
  losses: number;
  winRate: number;
  netPnl: number;
  avgWin: number;
  avgLoss: number;
  morningImpulsePnl: number;
  lateDayPnl: number;
  leaks: string[];
}

export function auditTradebook(trades: TradeRow[]): TradeAuditSummary {
  if (trades.length === 0) {
    return {
      totalTrades: 0,
      wins: 0,
      losses: 0,
      winRate: 0,
      netPnl: 0,
      avgWin: 0,
      avgLoss: 0,
      morningImpulsePnl: 0,
      lateDayPnl: 0,
      leaks: [],
    };
  }

  const wins = trades.filter((t) => t.pnl > 0);
  const losses = trades.filter((t) => t.pnl < 0);
  const netPnl = trades.reduce((sum, t) => sum + t.pnl, 0);
  const avgWin = wins.length ? wins.reduce((s, t) => s + t.pnl, 0) / wins.length : 0;
  const avgLoss = losses.length ? losses.reduce((s, t) => s + t.pnl, 0) / losses.length : 0;

  const isMorningOpen = (time: string) => {
    const [hh, mm] = time.split(':').map(Number);
    return hh === 9 && (mm ?? 0) <= 30;
  };
  const isLateDay = (time: string) => {
    const [hh] = time.split(':').map(Number);
    return (hh ?? 0) >= 14;
  };

  const morningImpulsePnl = trades
    .filter((t) => isMorningOpen(t.time))
    .reduce((s, t) => s + t.pnl, 0);
  const lateDayPnl = trades
    .filter((t) => isLateDay(t.time))
    .reduce((s, t) => s + t.pnl, 0);

  const leaks: string[] = [];
  if (morningImpulsePnl < 0) {
    leaks.push(`First-15-min / Morning-TV window (09:15–09:30) net P&L is ₹${morningImpulsePnl.toLocaleString('en-IN')}.`);
  }
  if (lateDayPnl < 0) {
    leaks.push(`Late-session trades (after 14:00) net P&L is ₹${lateDayPnl.toLocaleString('en-IN')}.`);
  }
  if (Math.abs(avgLoss) > avgWin && avgWin > 0) {
    leaks.push(`Average loss (₹${Math.round(Math.abs(avgLoss)).toLocaleString('en-IN')}) is larger than average win.`);
  }
  if (trades.some((t) => t.tag?.toLowerCase().includes('revenge'))) {
    leaks.push('Revenge-trade pattern detected after an earlier loss.');
  }

  return {
    totalTrades: trades.length,
    wins: wins.length,
    losses: losses.length,
    winRate: Math.round((wins.length / trades.length) * 100),
    netPnl,
    avgWin: Math.round(avgWin),
    avgLoss: Math.round(avgLoss),
    morningImpulsePnl,
    lateDayPnl,
    leaks,
  };
}
