import { SafeAreaView, FlatList, View, Text, StyleSheet } from "react-native";

const MOCK_50_MUTATIONS = Array.from({ length: 50 }, (_, idx) => {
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

const toIDR = (val) =>
  `${val >= 0 ? "+" : "-"}Rp ${Math.abs(val).toLocaleString("id-ID")}`;

export function FlatListDemo() {
  return (
    <View>
      <View style={styles.header}>
        <Text style={styles.title}>50 Mutasi Rekening (FlatList 60fps)</Text>
        <Text style={styles.sub}>
          Virtualisasi aktif — hanya item di jendela layar aktif yang dirender!
        </Text>
      </View>

      <FlatList
        data={MOCK_50_MUTATIONS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <View style={styles.leftCol}>
              <Text style={styles.merchant} numberOfLines={1}>
                {item.merchant}
              </Text>
              <Text style={styles.channel}>
                {item.id} · {item.channel}
              </Text>
            </View>
            <Text style={item.amount >= 0 ? styles.pos : styles.neg}>{toIDR(item.amount)}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#f8fafc" },
  header: { backgroundColor: "#1d3d70", padding: 16 },
  title: { color: "#ffffff", fontSize: 16, fontWeight: "800" },
  sub: { color: "#a7f3d0", fontSize: 12, marginTop: 4 },
  list: { padding: 14 },
  separator: { height: 10 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  leftCol: { flex: 1, paddingRight: 10 },
  merchant: { fontSize: 13, fontWeight: "700", color: "#0f172a" },
  channel: { fontSize: 11, color: "#64748b", marginTop: 2 },
  pos: { fontSize: 13, fontWeight: "800", color: "#16a34a" },
  neg: { fontSize: 13, fontWeight: "800", color: "#dc2626" },
});
