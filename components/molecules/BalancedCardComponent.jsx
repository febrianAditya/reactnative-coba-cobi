import { useEffect, useState, useRef } from "react";
import { StyleSheet, View, Text, Image, ActivityIndicator, Pressable, AppState, Platform, useWindowDimensions } from "react-native"
import { styles } from "../../theme/stylingGlobal";
import { handleShadow } from "../../theme/shadow"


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

const handleDimensionScreen = (dataWidthDimensionDwevice) => {
    // return Math.max(220, Math.min(Math.round(screenWidth - 64), 340));
    const batasAtas =  Math.min(
        Math.round(dataWidthDimensionDwevice - 64), 
        340
    )

    const finalWidth = Math.max(220, batasAtas)

    console.log(finalWidth, "==> value width")
    return finalWidth
}   

export function BalancedCard({ dataDummy }) {
    const [isLoading, setIsLoading] = useState(true)
    const [isMask, setIsMask] = useState(true)
    const dimensionDevice = useWindowDimensions()
    console.log(dimensionDevice.width)


    console.log(Platform.OS)

    const appState = useRef(AppState.currentState);
    const [appStateVisible, setAppStateVisible] = useState(appState.current);

    useEffect(() => {
        const timerLoading = setTimeout(() => {
            console.log("Jo Terpanggil")
            setIsLoading(false)
        }, 3000)

        return () => clearTimeout(timerLoading)
    }, [])

    useEffect(() => {
        const appState = AppState.addEventListener("change", nextAppState => {
            console.log(nextAppState, "==> MAS ALDI TANPA PEMANIS BUATAN")
            if (appState.current?.match(/inactive|background/) && nextAppState === 'active') {
                console.log('App has come to the foreground!');
            }

            appState.current = nextAppState;
            setAppStateVisible(appState.current);
            console.log('AppState', appState.current);
        })
        
        return () => {
            appState.remove();
        };
    }, [])

    const handleOnPres = () => {
        // console.log("Jo Tertekan")
        setIsMask(!isMask)
    }
    // console.log(props, "==> INI APA")
    return(
            <>

                {
                    isLoading ? <ActivityIndicator/> : (
                        <View style={{ alignItems: "center"}}>

                            <View style={
                                [
                                    styles.card,
                                    handleShadow,
                                    {
                                        width: handleDimensionScreen(dimensionDevice.width),
                                        // marginHorizontal: "auto"
                                    }
                                ]
                            } >
                                <View style={{ display: "flex", flexDirection: "row", justifyContent: "space-between", }}>
                                    <View>
                                        <Text style={styles.textHeader}>Giro Operasional</Text>
                                        <Text style={styles.textParagraph}>{dataDummy.namePt}</Text>
                                        <Text style={styles.textParagraph}>
                                            {
                                                isMask ? (
                                                    "Rp *******"
                                                ) : (
                                                    currency(dataDummy.amountPt)
                                                )
                                            }
                                        </Text>
                                    </View>
                                    <Image
                                        style={styles.imageProfile}
                                        source={{
                                            uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEj8yt69X00YnC7dAu41Z0yfZ-T_aGbS00O3bAUzx3i-4xluwn0jb9xPk&s=10'
                                        }}
                                    />
                                </View>

                                <View>

                                        <Pressable onPress={handleOnPres} style={{ borderWidth: 1, borderRadius: 40, backgroundColor: "#f06634", alignItems: "center" }}>
                                            <Text>
                                                {
                                                    isMask ? (
                                                        "Show Saldo"
                                                    ) : (
                                                        "Hide Saldo"
                                                    )
                                                }
                                            </Text>
                                        </Pressable>
                                </View>
                            </View>


                        </View>


                    )
                }
                        
            </>

    )
}
