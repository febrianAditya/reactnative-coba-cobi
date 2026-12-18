export const MOCK_20_MUTATIONS = Array.from({ length: 20 }, (_, idx) => {
  const num = idx + 1;
  const channels = ["QRIS", "BI-FAST", "VA"];
  const isInflow = num % 3 === 0;
  return {
    id: `TX-MOB-${String(num).padStart(3, "0")}`,
    merchant: isInflow ? `Settlement UMKM #${num}` : `Pembayaran QRIS Merchant #${num}`,
    channel: channels[idx % channels.length],
    amount: isInflow ? 1250000 + num * 10000 : -(45000 + num * 5000),
  };
});

