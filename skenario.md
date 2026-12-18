Datanya 

Demo 1
- Buat Component
- Buat SafeArea (bukan dari react native)
- Buat View (div)
- Buat Text (teks)
- Buat props
- Buat function Bapak/Ibu

Demo 1 part 2 kerjain yang repo


Demo 2
Pressable
- Buat Pressable
- Buat function untuk listener
- Buat styling untuk handle pressable
- onPress panggil function

TextInput
- Buat TextInput
- rubah ke setState
- Tampilkan


Demo 3
const MOCK_20_MUTATIONS = Array.from({ length: 20 }, (_, idx) => {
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
- Buat FlatList