// import { View, Text, StyleSheet } from "react-native";

import { SandboxComponent } from "./components/SandboxComponent";
// import { SafeAreaView } from "react-native-safe-area-context";
import { FlatListDemo } from "./components/FlatListDemo";


import { Text, View, StyleSheet, Pressable, TextInput } from "react-native";
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";
import { useState } from "react";
import { DemoOneComponent } from "./components/DemoOneComponent";
import { TransactionComponent } from "./components/TransactionComponent";
import { MOCK_20_MUTATIONS } from "./sandBox";
// import { Sesi2Demo2Component } from "./components/Sesi2Demo2Component"
import { StatusBar } from "expo-status-bar";


export default function App() {
  const [textInputUser, setTextInputUser] = useState("Latif")
  const dataMock = MOCK_20_MUTATIONS

  const dataDummy = {
    namePt: "PT Nusanatara Indah",
    amountPt: 500000,
  }

  return (
    // <SafeAreaView>
    //   {/* <FlatListDemo/> */}
    // </SafeAreaView>
    <>
      {/* <h1>This is Dashboard Page</h1> */}
      <SafeAreaProvider>
        <SafeAreaView>
        <StatusBar
          showHideTransition={statusBarTransition}
          hidden={hidden}
        />
          <DemoOneComponent dataDummy={dataDummy}/>
          {/* <TransactionComponent dataTransaction={dataMock}/> */}
          {/* <Sesi2Demo2Component style={{ }}/> */}
        </SafeAreaView>
      </SafeAreaProvider>
    </>
  );
}

const styles = StyleSheet.create({
  colorFont: {
    color: "red"
  },

  borderInput: {
    borderWidth: 1
  }
})

