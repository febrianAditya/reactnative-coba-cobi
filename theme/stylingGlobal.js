import { StyleSheet } from "react-native";
import { colorApp } from "./color";


export const styles = StyleSheet.create({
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
        backgroundColor: "#1d3d70",
        borderRadius: 12,
        padding: 16,
        marginHorizontal: 20,
    },
    textHeader: {
        fontSize: 20,
        color: colorApp.colorText
    },
    textParagraph: {
        color: colorApp.colorText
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
})