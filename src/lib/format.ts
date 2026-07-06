export interface FormatUSDOptions {
  /** Force exactly two decimal places (e.g. "$180.00") instead of the
   * default whole-dollar-when-round behavior. Used by the payment
   * breakdown, which always shows cents per the design spec. */
  cents?: boolean;
}

export function formatUSD(amount: number, options?: FormatUSDOptions): string {
  const forceCents = options?.cents ?? false;
  return amount.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: forceCents || amount % 1 !== 0 ? 2 : 0,
    maximumFractionDigits: 2,
  });
}

export function formatFollowers(count: number): string {
  if (count >= 1000) {
    const k = count / 1000;
    return `${k % 1 === 0 ? k.toFixed(0) : k.toFixed(1)}K`;
  }
  return `${count}`;
}

export function formatDelta(delta: number, suffix: string = "vs Apr"): string {
  const pct = Math.round(delta * 100);
  return `${pct >= 0 ? "+" : ""}${pct}% ${suffix}`;
}
