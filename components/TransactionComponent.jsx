import { View, Text, FlatList, StyleSheet } from "react-native";



export function TransactionComponent({ dataTransaction}) {
    // console.log(dataTransaction, '==> INI DARI CHJILD COMPONENT')
    const RenderItem = ({item}) => (
        <View style={styles.cardItem}>
            <Text>
                {item}
            </Text> 
        </View>
    )
    

    return(
        <View>
            <Text>This is Transcation Component</Text>
            <FlatList
                data={dataTransaction}
                keyExtractor={dataTransaction => dataTransaction.id}
                renderItem={({ item }) => <RenderItem item={item.merchant} />}
            />
        </View>
    )
}



const styles = StyleSheet.create({
    cardItem: {
        backgroundColor: '#f9c2ff',
        padding: 20,
        marginVertical: 8,
        marginHorizontal: 16,
    }
})