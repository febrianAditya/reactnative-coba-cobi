import { FlatList, View, Text } from "react-native"

// {
//     id: `TX-MOB-${String(num).padStart(3, "0")}`,
//     merchant: isInflow ? `Settlement UMKM #${num}` : `Pembayaran QRIS Merchant #${num}`,
//     channel: channels[idx % channels.length],
//     amount: isInflow ? 1250000 + num * 10000 : -(45000 + num * 5000),
//   };

function currency (inputNumber) {
    return Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR"
    }).format(inputNumber)
}

export function TransactionListComponent({ dataDummy }) {
    // console.log(dataDummy, "==> DATA DARI PARENT")

    const CardItemTransaction = ({dataDummy}) => (
        <View style={{ alignItems: "center"}}>
            <View style={{
                backgroundColor: "grey",
                marginVertical: 4,
                padding: 10,
                width: 300,
                borderRadius: 10,
            }}>
                    {/* {console.log(dataDummy, "==> INI PER ELEMENT")} */}
                    <Text numberOfLines={1} >Lorem ipsum dolor sit amet consectetur adipisicing elit. Ullam labore eius, pariatur est nemo necessitatibus doloremque? Ab consequuntur laudantium, omnis reiciendis cum, ut deleniti, beatae illum maiores eos esse excepturi!</Text>
                    <Text>{dataDummy.channel}</Text>
                    <Text>{currency(dataDummy.amount)}</Text>
            </View>
        </View>
    )

    return(
        <>
        {/* <FlatList
        data={DATA}
        renderItem={({item}) => <Item title={item.title} />}
        keyExtractor={item => item.id}
      /> */}
            <Text>Transaction List</Text>
            <FlatList
                data={dataDummy}
                keyExtractor={el => el.id}
                renderItem={({ item}) => <CardItemTransaction dataDummy={item}/>}

                // renderItem={({ item }) => (
                //     <View>

                //         {console.log(item, "==> INI PER ELEMENT")}
                //         {/* <Text>{dataDummy.merchant}</Text>
                //         <Text>{dataDummy.channel}</Text>
                //         <Text>{dataDummy.amount}</Text> */}
                //     </View>
                // )}
            />
        </>
    )
}