import { useState } from "react";
import { View, Text, TextInput, Pressable, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const formatIDR = (val) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(val);

export function DemoTwoComponent() {
  const [amount, setAmount] = useState("");
  const [status, setStatus] = useState("Masukkan nominal minimal Rp 10.000.");

  const numericAmount = Number.parseInt(amount.replace(/\D/g, ""), 10) || 0;
  const isValid = numericAmount >= 10000;

  function handleSend() {
    if (!isValid) {
      setStatus("Nominal minimal BI-FAST adalah Rp 10.000.");
      return;
    }
    setStatus(`Permintaan transfer ${formatIDR(numericAmount)} via BI-FAST berhasil dicatat!`);
    setAmount("");
  }

  return (
    <View style={styles.panel}>
        <Text style={styles.eyebrow}>WONDR MOBILE · BI-FAST</Text>
        <Text style={styles.title}>Transfer Cepat BI-FAST</Text>

        <Text style={styles.label}>Nominal Transfer (IDR)</Text>
        <TextInput
          value={amount}
          onChangeText={setAmount}
          keyboardType="numeric"
          placeholder="Contoh: 250000"
          style={styles.input}
        />

        <Pressable
          onPress={handleSend}
          disabled={!isValid}
          style={({ pressed }) => [
            styles.btn,
            !isValid && styles.btnDisabled,
            pressed && styles.btnPressed,
          ]}
        >
          <Text style={styles.btnText}>Kirim BI-FAST</Text>
        </Pressable>

        <View style={styles.statusBox}>
          <Text style={styles.statusText}>{status}</Text>
        </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#f8fafc", padding: 16 },
  panel: { backgroundColor: "#ffffff", borderRadius: 16, padding: 18, gap: 12 },
  eyebrow: { fontSize: 11, fontWeight: "800", color: "#f06634" },
  title: { fontSize: 18, fontWeight: "800", color: "#1d3d70" },
  label: { fontSize: 12, fontWeight: "600", color: "#475569" },
  input: {
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: "#0f172a",
  },
  btn: {
    minHeight: 50,
    borderRadius: 12,
    backgroundColor: "#1d3d70",
    alignItems: "center",
    justifyContent: "center",
  },
  btnDisabled: { backgroundColor: "#94a3b8" },
  btnPressed: { opacity: 0.78 },
  btnText: { color: "#ffffff", fontSize: 15, fontWeight: "700" },
  statusBox: { backgroundColor: "#f0fdfa", borderRadius: 10, padding: 12 },
  statusText: { fontSize: 13, color: "#006885", fontWeight: "600" },
});
