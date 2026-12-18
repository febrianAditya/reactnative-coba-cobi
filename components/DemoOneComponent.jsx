import { StyleSheet, View, Text, Image } from "react-native"

function currency (inputNumber) {
    return Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR"
    }).format(inputNumber)
}

/**
 * Sesi 11 · Demo 1 (Starter) — Dapat ditempel langsung ke snack.expo.dev!
 *
 * TODO 1:
 * - Format saldo `18500000` menggunakan `Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 })`.
 * - Tampilkan label "GIRO OPERASIONAL", nama pemilik "PT Nusantara Kreatif (Sintetis)", dan saldo terformat di dalam <Text>.
 *
 * TODO 2:
 * - Lengkapi `styles.card` (backgroundColor: "#1d3d70", borderRadius: 16, padding: 20)
 * - Pasang warna teks langsung pada `styles.eyebrow` ("#f06634") dan `styles.amount` ("#ffffff") karena React Native TIDAK punya CSS cascade!
 */

export function DemoOneComponent({ dataDummy }) {
    // console.log(props, "==> INI APA")
    return(

            <View style={styles.card}>
                <View>
                    <Text style={styles.textHeader}>Giro Operasional</Text>
                    <Text>{dataDummy.namePt}</Text>
                    <Text>{currency(dataDummy.amountPt)}</Text>
                </View>
                <Image
                    style={styles.imageProfile}
                    source={{
                        uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEj8yt69X00YnC7dAu41Z0yfZ-T_aGbS00O3bAUzx3i-4xluwn0jb9xPk&s=10'
                    }}
                />

            </View>        

    )
}


const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: "#f8fafc",
        padding: 16,
        gap: 14
    },
    headerProfile: {
        display: "flex",
        flexDirection: "row"
    },
    imageProfile: {
        height:40,
        width: 40,
        borderRadius: 100
    },
    card: {
        backgroundColor: "#e2e8f0",
        borderRadius: 12,
        padding: 16,
        marginHorizontal: 20,
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between"
    },
    textHeader: {
        fontSize: 20
    },
    eyebrow: {
        fontSize: 12,
        fontWeight: "700",
        color: "#334155",
    },
    holder: {
        color: "#e2e8f0",
        fontSize: 14,
        fontWeight: "600",
        marginTop: 4,
    },
    accountNo: {
        color: "#94a3b8",
        fontSize: 12,
    },
    amount: {
        fontSize: 26,
        fontWeight: "800",
        marginTop: 10,
    },
});