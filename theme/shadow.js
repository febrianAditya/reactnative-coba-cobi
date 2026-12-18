

import { Platform } from "react-native";


export const handleShadow = Platform.select({
    ios: {
        shadowColor: "#0F172A",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.12,
        shadowRadius: 8,
    },


    android: {
        elevation: 10
    },

    default: {}
})