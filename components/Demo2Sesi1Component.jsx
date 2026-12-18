import { View, StyleSheet, Pressable, Text } from "react-native";



export function Demo2SesiComponent() {
    const buttonText = ["QRIS", "TRANSFER", "VA"]

    return(
        <View style={styles.buttonContainer}>
            {
                buttonText.map((data, idx) => (
                    <Pressable key={idx} style={styles.buttonAction}>
                        <Text>
                            {data}
                        </Text>
                    </Pressable>
                ))
            }

        </View>
    )
}


const styles = StyleSheet.create({
    carBody: {
        backgroundColor: "red"
    },
    buttonContainer : {
        marginTop: 20,
        display: "flex", 
        flexDirection: "row",
        // justifyContent: "center",
        justifyContent: "space-around",
        gap: 10
    },
    buttonAction: {
        backgroundColor: "grey",
        padding: 15,
        borderRadius: 20,
        flex: 1,
        minHeight: 64
        // width: 
    }
})