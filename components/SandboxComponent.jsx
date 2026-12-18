import { View, Pressable, Text, StyleSheet } from "react-native"

export function SandboxComponent() {
    const inputUser = {
        amount: 5000
    }

    const valueValid = inputUser.amount >= 10000


 
    return(
        <View>


        </View>
    )
}

const styles = StyleSheet.create({
    buttonPress: {
        borderRadius: 12,
        padding: 15,
        borderWidth: 2
    }
});