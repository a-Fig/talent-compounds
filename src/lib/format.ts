export function formatUSD(amount: number): string {
  return amount.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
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
